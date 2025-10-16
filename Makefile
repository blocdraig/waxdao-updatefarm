generate:
	npx @wharfkit/cli generate $(word 2,$(MAKECMDGOALS)) -u https://wax.greymass.com -f ./src/types/contracts/$(word 2,$(MAKECMDGOALS)).ts

%:
	@: