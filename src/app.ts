import { APIClient } from '@wharfkit/antelope';
import { ContractKit } from '@wharfkit/contract';
import { Session } from '@wharfkit/session';
import { WalletPluginPrivateKey } from '@wharfkit/wallet-plugin-privatekey';
import { z } from 'zod';
import BN from 'bn.js';
import {
  abi as AtomicassetsAbi,
  Types as AtomicassetsTypes,
} from './types/contracts/atomicassets';
import {
  abi as WaxdaoFarmerAbi,
  Types as WaxdaoFarmerTypes,
} from './types/contracts/waxdaofarmer';

const envSchema = z.object({
  ACTOR: z.string(),
  PERMISSION: z.string(),
  CHAIN_ID: z.hash('sha256'),
  CHAIN_URL: z.string(),
  PRIVATE_KEY: z.string(),
  INTERVAL: z.coerce.number().optional().default(60),
  BATCH_SIZE: z.coerce.number().optional().default(4),
});
const env = envSchema.parse(process.env);

const session = new Session({
  actor: env.ACTOR,
  permission: env.PERMISSION,
  chain: {
    id: env.CHAIN_ID,
    url: env.CHAIN_URL,
  },
  walletPlugin: new WalletPluginPrivateKey(env.PRIVATE_KEY),
});

const api = new APIClient({ url: env.CHAIN_URL });

const WAXDAOFARMER = 'waxdaofarmer';

const contractKit = new ContractKit(
  { client: api },
  {
    abis: [
      {
        name: 'atomicassets',
        abi: AtomicassetsAbi,
      },
      {
        name: 'waxdaofarmer',
        abi: WaxdaoFarmerAbi,
      },
    ],
  }
);

const atomicassets = await contractKit.load('atomicassets');

const logtime = () => {
  return new Date().toISOString().slice(0, -5).replace('T', ' ') + ': ';
};

const checkCollection = async (collection: string) => {
  const collectionData: AtomicassetsTypes.collections_s | null =
    await atomicassets.table('collections').get(collection);
  if (!collectionData) {
    return false;
  }
  if (
    !collectionData.notify_accounts
      .map((account) => account.toString())
      .includes(WAXDAOFARMER)
  ) {
    return false;
  }
  return true;
};

const updateFarms = async () => {
  const waxdaofarmer = await contractKit.load(WAXDAOFARMER);

  const farms: WaxdaoFarmerTypes.farms[] = await waxdaofarmer
    .table('farms')
    .all();

  console.log(logtime() + 'Farms found: ' + farms.length);

  if (farms.length === 0) {
    return;
  }

  const farmChecks = await Promise.all(
    farms.map(async (farm) => {
      if (farm.cpu_payer.toString() !== WAXDAOFARMER) {
        return { farm, valid: false, reason: 'CPU payer is not WAXDAOFARMER' };
      }
      if (['waxapes', 'waxdaopoints'].includes(farm.farmname.toString())) {
        return { farm, valid: false, reason: 'Farm name is not valid' };
      }
      if (parseFloat(farm.poolsize.quantity) <= 0) {
        return { farm, valid: false, reason: '' };
      }
      if (farm.enddate.toNumber() < Date.now() / 1000) {
        return { farm, valid: false, reason: 'End date is in the past' };
      }
      if (farm.totalstaked.value <= new BN(0)) {
        return { farm, valid: false, reason: 'Total staked is not valid' };
      }
      if (farm.lastupdate.toNumber() > Date.now() / 1000 - 86400) {
        return { farm, valid: false, reason: '' };
      }
      if (
        new BN(farm.poolsize.units.toString()).lt(
          new BN(farm.hourlyreward.units.toString())
        )
      ) {
        return {
          farm,
          valid: false,
          reason: `Pool size is less than hourly reward, pool size: ${farm.poolsize.quantity}, hourly reward: ${farm.hourlyreward.quantity}`,
        };
      }
      if (
        farm.reward_type.toString() === 'static' &&
        new BN(farm.poolsize.units.toString()).lt(
          new BN(farm.hourlyreward.units.toString()).mul(farm.totalstaked.value)
        )
      ) {
        return {
          farm,
          valid: false,
          reason: `Pool size is not enough, pool size: ${farm.poolsize.quantity}, hourly reward: ${farm.hourlyreward.quantity}, total staked: ${farm.totalstaked.value}`,
        };
      }
      // if (farm.collection.toString() !== '') {
      //   if (!(await checkCollection(farm.collection.toString()))) {
      //     return { farm, valid: false, reason: 'Collection is not valid' };
      //   }
      // }
      if (farm.farmtype.toString() === 'nc.v2' && farm.collections.length > 0) {
        for (const collection of farm.collections) {
          if (
            collection.is_authorized.toNumber() === 1 &&
            !(await checkCollection(collection.collection_name.toString()))
          ) {
            return { farm, valid: false, reason: 'Collections are not valid' };
          }
        }
      }
      return { farm, valid: true, reason: '' };
    })
  );

  const invalidFarms = farmChecks.filter((result) => !result.valid);
  console.log(logtime() + 'Invalid farms: ' + invalidFarms.length);
  // console.debug('********************');
  // console.debug(
  //   logtime() +
  //     invalidFarms
  //       .filter((result) => result.reason !== '')
  //       .map(
  //         (result) =>
  //           `Farm: ${result.farm.farmname.toString()} - ${result.reason}`
  //       )
  //       .join('\n')
  // );
  // console.debug('********************');

  const farmsMeetCriteria = farmChecks
    .filter((result) => result.valid)
    .map((result) => result.farm);

  console.log(logtime() + 'Farms to update: ' + farmsMeetCriteria.length);

  if (farmsMeetCriteria.length === 0) {
    return;
  }

  farmsMeetCriteria.sort(
    (a, b) => b.lastupdate.toNumber() - a.lastupdate.toNumber()
  );

  const farmsToUpdate = farmsMeetCriteria.slice(0, env.BATCH_SIZE);

  console.log(logtime() + 'Farms updating: ' + farmsToUpdate.length);

  const farmscopy: WaxdaoFarmerTypes.farmscopy[] = await waxdaofarmer
    .table('farmscopy')
    .all();

  const actions = [];

  for (const farm of farmsToUpdate) {
    const farmId = farmscopy.find(
      (f) => f.farmname.toString() === farm.farmname.toString()
    )?.ID;
    if (!farmId) {
      continue;
    }
    actions.push(waxdaofarmer.action('updatefarm', { farm_number: farmId }));
  }

  if (actions.length === 0) {
    console.log(logtime() + 'No actions to execute');
    return;
  }

  const result = await session.transact({ actions });
  console.log(logtime() + `Transaction was successfully broadcast!`);
  console.log(logtime() + result.response?.transaction_id);
};

const pollUpdateFarms = async () => {
  console.info(logtime() + '* Update Farms');
  try {
    await updateFarms();
  } catch (e: any) {
    console.error(logtime() + `${e && e.message}`, e);
  }
  console.info(logtime() + `Waiting ${env.INTERVAL} seconds before next run`);
  console.info(logtime() + `--<>--<>--<>--<>--<>--<>--<>--<>--`);
  setTimeout(pollUpdateFarms, env.INTERVAL * 1000);
};

const init = async () => {
  console.info(logtime() + '* Init');
  console.info(logtime() + `--<>--<>--<>--<>--<>--<>--<>--<>--`);
  await pollUpdateFarms();
};

init();
