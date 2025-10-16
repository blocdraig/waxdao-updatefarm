import type {Action, AssetType, Float64Type, NameType, UInt64Type} from '@wharfkit/antelope'
import {
    ABI,
    Asset,
    Blob,
    Float64,
    Name,
    Struct,
    UInt16,
    UInt32,
    UInt64,
    UInt8,
} from '@wharfkit/antelope'
import type {ActionOptions, ContractArgs, PartialBy, Table} from '@wharfkit/contract'
import {Contract as BaseContract} from '@wharfkit/contract'
export const abiBlob = Blob.from(
    'DmVvc2lvOjphYmkvMS4yAFwWTk9OX0NVU1RPRElBTF9URU1QTEFURQAED2NvbGxlY3Rpb25fbmFtZQRuYW1lC3RlbXBsYXRlX2lkBnVpbnQ2NA1ob3VybHlfcmV3YXJkBWFzc2V0Cm11bHRpcGxpZXIHZmxvYXQ2NBRTVEFLRUFCTEVfQ09MTEVDVElPTgACD2NvbGxlY3Rpb25fbmFtZQRuYW1lDWlzX2F1dGhvcml6ZWQFdWludDgSU1RBS0VBQkxFX1RFTVBMQVRFAAMPY29sbGVjdGlvbl9uYW1lBG5hbWULdGVtcGxhdGVfaWQGdWludDY0DWhvdXJseV9yZXdhcmQFYXNzZXQGV0FYQVBFAAIIYXNzZXRfaWQGdWludDY0BW93bmVyBG5hbWUKYWRkY29sYXV0aAADBHVzZXIEbmFtZQhmYXJtbmFtZQRuYW1lCmNvbGxlY3Rpb24EbmFtZQlhZGRpZ25vcmUAAg9hdXRob3JpemVkX3VzZXIEbmFtZQ9jb2xsZWN0aW9uX25hbWUEbmFtZQlhZGRuY3RlbXAAAwR1c2VyBG5hbWUIZmFybW5hbWUEbmFtZQ10ZW1wbGF0ZV9pbmZvFk5PTl9DVVNUT0RJQUxfVEVNUExBVEUJYWRkbmV3Y29sAAMEdXNlcgRuYW1lCGZhcm1uYW1lBG5hbWUKY29sbGVjdGlvbgRuYW1lCGFkZHBvaW50AAIPYXV0aG9yaXplZF91c2VyBG5hbWUOcG9pbnRfcmVjZWl2ZXIEbmFtZQthZGRza2lwZmFybQACD2F1dGhvcml6ZWRfdXNlcgRuYW1lCGZhcm1uYW1lBG5hbWUIYWRkdGVtcGwAAwR1c2VyBG5hbWUIZmFybW5hbWUEbmFtZQh0ZW1wX2lkcwh1aW50NjRbXQthbGNvcmFzc2V0cwAKBnN5bWJvbAZzeW1ib2wNdG90YWxfYmFsYW5jZQZ1aW50NjQOYXNzZXRfMV9zeW1ib2wGc3ltYm9sEGFzc2V0XzFfY29udHJhY3QEbmFtZQ5hc3NldF8xX2Ftb3VudAZ1aW50NjQTYXNzZXRfMV9hbW91bnRfc2VudAZ1aW50NjQOYXNzZXRfMl9zeW1ib2wGc3ltYm9sEGFzc2V0XzJfY29udHJhY3QEbmFtZQ5hc3NldF8yX2Ftb3VudAZ1aW50NjQTYXNzZXRfMl9hbW91bnRfc2VudAZ1aW50NjQLYXNzZXJ0c3Rha2UAAwR1c2VyBG5hbWUIZmFybW5hbWUEbmFtZRBhc3NldHNfdG9fYXNzZXJ0CHVpbnQ2NFtdCWJhbm5lcmFkcwADBHRpbWUGdWludDY0BHVzZXIEbmFtZQRpbmZvCHN0cmluZ1tdB2JhbnVzZXIAAwpmYXJtX293bmVyBG5hbWULdXNlcl90b19iYW4EbmFtZQhmYXJtbmFtZQRuYW1lCWJsYWNrbGlzdAACAklEBnVpbnQ2NAh1c2VybmFtZQRuYW1lDGJ1bGthZGR0ZW1wcwADBHVzZXIEbmFtZQhmYXJtbmFtZQRuYW1lCXRlbXBsYXRlcxRTVEFLRUFCTEVfVEVNUExBVEVbXQtjaGVja293bmVycwAACGNsYWltYWxsAAEEdXNlcgRuYW1lDGNsYWltYWxscG9vbAABBHVzZXIEbmFtZQxjbGFpbWxwdG9rZW4AAgR1c2VyBG5hbWUIcG9vbG5hbWUEbmFtZQxjbGFpbXBvb2xyd2QAAgRwb29sBG5hbWUEdXNlcgRuYW1lDGNsYWltcmV3YXJkcwACBGZhcm0EbmFtZQR1c2VyBG5hbWULY2xvc2VkcG9vbHMAAQRwb29sBG5hbWUKY3JlYXRlZmFybQAOBHVzZXIEbmFtZQhmYXJtbmFtZQRuYW1lC3Jld2FyZHRva2VuBnN0cmluZwlwcmVjaXNpb24Gc3RyaW5nDnJld2FyZGNvbnRyYWN0BG5hbWURY29sbGVjdGlvblRvU3Rha2UEbmFtZQ1zY2hlbWFUb1N0YWtlBG5hbWUEaXBmcwZzdHJpbmcHZW5kdGltZQZ1aW50NjQHbWludGltZQZ1aW50NjQIZmFybXR5cGUEbmFtZQx0ZW1wbGF0ZV9jc3YGc3RyaW5nC3Jld2FyZF90eXBlBG5hbWUSZGVjaW1hbF9ob3VybHlfY2FwB2Zsb2F0NjQKZGVsZXRlZmFybQACBHVzZXIEbmFtZQhmYXJtbmFtZQRuYW1lDGVkaXRhZGJhbm5lcgAGBHVzZXIEbmFtZQxiYW5uZXJfb3duZXIEbmFtZQpzdGFydF90aW1lBnVpbnQ2NAlpcGZzX2hhc2gGc3RyaW5nC3dlYnNpdGVfdXJsBnN0cmluZw5hbW91bnRfb2ZfZGF5cwZ1aW50NjQMZWRpdGNwdXBheWVyAAMEdXNlcgRuYW1lBGZhcm0EbmFtZQ1uZXdfY3B1X3BheWVyBG5hbWULZWRpdGZhcm1jb2wAAwR1c2VyBG5hbWUHbmV3X2NvbARuYW1lBGZhcm0EbmFtZQxlZGl0ZmFybWxvZ28AAwR1c2VyBG5hbWUIZmFybW5hbWUEbmFtZRBhdmF0YXJfaXBmc19oYXNoBnN0cmluZwllbXB0eWZhcm0AAwt3aG9fYXJlX3lvdQRuYW1lCHJlY2VpdmVyBG5hbWUIZmFybW5hbWUEbmFtZQllbXB0eXBvb2wAAwt3aG9fYXJlX3lvdQRuYW1lCHBvb2xuYW1lBG5hbWUIcmVjZWl2ZXIEbmFtZQxleGNsdWRldGVtcHMAAw9hdXRob3JpemVkX3VzZXIEbmFtZQlmYXJtX25hbWUEbmFtZRR0ZW1wbGF0ZXNfdG9fZXhjbHVkZQh1aW50NjRbXQpleHRlbmRmYXJtAAIIZmFybW5hbWUEbmFtZQdlbmR0aW1lBnVpbnQ2NApleHRlbmRwb29sAAIIcG9vbG5hbWUEbmFtZQtkYXlzX3RvX2FkZAZ1aW50NjQMZmFybXByb2ZpbGVzAA0CSUQGdWludDY0CGZhcm1uYW1lBG5hbWUGYXV0aG9yBG5hbWULZGVzY3JpcHRpb24Gc3RyaW5nCHRlbGVncmFtBnN0cmluZwdkaXNjb3JkBnN0cmluZwd0d2l0dGVyBnN0cmluZwd3ZWJzaXRlBnN0cmluZwtsYXRlc3RfZHJvcAZzdHJpbmcGaW1hZ2UxBnN0cmluZwZpbWFnZTIGc3RyaW5nBmltYWdlMwZzdHJpbmcLd2hpdGVsaXN0ZWQGc3RyaW5nBWZhcm1zABkCSUQGdWludDY0CGZhcm1uYW1lBG5hbWUHY3JlYXRvcgRuYW1lC3Jld2FyZHRva2VuBnN0cmluZwhjb250cmFjdARuYW1lCmNvbGxlY3Rpb24EbmFtZQZzY2hlbWEEbmFtZQhwb29sc2l6ZQVhc3NldAdtaW50aW1lBnVpbnQ2NAdlbmRkYXRlBnVpbnQ2NARsb2dvBnN0cmluZwxob3VybHlyZXdhcmQFYXNzZXQLdG90YWxzdGFrZWQGdWludDY0CGZhcm10eXBlBG5hbWUJdGVtcGxhdGVzCHVpbnQ2NFtdDnRlbXBsYXRlX2xpbWl0BnVpbnQzMgpsYXN0dXBkYXRlBnVpbnQ2NAtyZXdhcmRfdHlwZQRuYW1lCmhvdXJseV9jYXAGdWludDY0C2NvbGxlY3Rpb25zFlNUQUtFQUJMRV9DT0xMRUNUSU9OW10PbWF4X2JvbnVzX3Bvb2xzBXVpbnQ4EWFsbG93X25ld19tZW1iZXJzBXVpbnQ4CWNwdV9wYXllcgRuYW1lDHRpbWVfY3JlYXRlZAZ1aW50NjQEdGllcgV1aW50OAlmYXJtc2NvcHkAAgJJRAZ1aW50NjQIZmFybW5hbWUEbmFtZQlmYXJtc2R1cGUAEwJJRAZ1aW50NjQIZmFybW5hbWUEbmFtZQdjcmVhdG9yBG5hbWULcmV3YXJkdG9rZW4Gc3RyaW5nCGNvbnRyYWN0BG5hbWUKY29sbGVjdGlvbgRuYW1lBnNjaGVtYQRuYW1lCHBvb2xzaXplBWFzc2V0B21pbnRpbWUGdWludDY0B2VuZGRhdGUGdWludDY0BGxvZ28Gc3RyaW5nDGhvdXJseXJld2FyZAVhc3NldAt0b3RhbHN0YWtlZAZ1aW50NjQIZmFybXR5cGUEbmFtZQl0ZW1wbGF0ZXMIdWludDY0W10OdGVtcGxhdGVfbGltaXQGdWludDMyCmxhc3R1cGRhdGUGdWludDY0C3Jld2FyZF90eXBlBG5hbWUKaG91cmx5X2NhcAZ1aW50NjQMZmFybXRtcGxhdGVzAAQLdGVtcGxhdGVfaWQGdWludDY0CmNvbGxlY3Rpb24EbmFtZQ1yZXdhcmRfYW1vdW50BWFzc2V0CGNvbnRyYWN0BG5hbWUMaW5pdGJhbm5lcmFkAAMWc3RhcnRfdGltZV9vZl9maXJzdF9hZAZ1aW50NjQPYW1vdW50X29mX3Nsb3RzBnVpbnQ2NA5ob3Vyc19wZXJfc2xvdAZ1aW50NjQKaW5pdGxlbWJhcwACBHVzZXIEbmFtZQZhc3NldHMIV0FYQVBFW10Ma2lja2Zyb21wb29sAAIMdXNlcl90b19raWNrBG5hbWUIcG9vbG5hbWUEbmFtZQhraWNrbWFueQADBHVzZXIEbmFtZRFxdWFudGl0eV9vZl91c2VycwZ1aW50NjQIZmFybW5hbWUEbmFtZQhraWNrdXNlcgACDHVzZXJfdG9fa2ljawRuYW1lCGZhcm1uYW1lBG5hbWUJbGVhdmVmYXJtAAIEdXNlcgRuYW1lBGZhcm0EbmFtZQhscGNsYWltcwACBHVzZXIEbmFtZRBhbW91bnRzX3JlY2VpdmVkB2Fzc2V0W10HbWV0cmljcwADAklEBnVpbnQ2NAZtZXRyaWMGc3RyaW5nB2NvdW50ZXIGdWludDY0Cm1vZGlmeWZhcm0ACAhmYXJtbmFtZQRuYW1lBnNjaGVtYQRuYW1lCWZhcm1fdHlwZQRuYW1lC3Jld2FyZF90eXBlBG5hbWUKaG91cmx5X2NhcAZ1aW50NjQKZXhwaXJhdGlvbgZ1aW50NjQSbWluaW11bV9zdGFrZV9EQVlTBnVpbnQ2NARsb2dvBnN0cmluZwtuY3RlbXBsYXRlcwAFC3RlbXBsYXRlX2lkBnVpbnQ2NApjb2xsZWN0aW9uBG5hbWUNcmV3YXJkX2Ftb3VudAVhc3NldAhjb250cmFjdARuYW1lCm11bHRpcGxpZXIHZmxvYXQ2NApuZXdwcm9maWxlAAsEdXNlcgRuYW1lCGZhcm1uYW1lBG5hbWULZGVzY3JpcHRpb24Gc3RyaW5nCHRlbGVncmFtBnN0cmluZwdkaXNjb3JkBnN0cmluZwd0d2l0dGVyBnN0cmluZwd3ZWJzaXRlBnN0cmluZwtsYXRlc3RfZHJvcAZzdHJpbmcGaW1hZ2UxBnN0cmluZwZpbWFnZTIGc3RyaW5nBmltYWdlMwZzdHJpbmcMbm9uY3VzdG9kaWFsAAUIYXNzZXRfaWQGdWludDY0DXN0YWtpbmdfcG93ZXIHZmxvYXQ2NBZyZWNvdmVyeV9pbnRlcmFsc19sZWZ0BnVpbnQ2NAZ3YWxsZXQEbmFtZQhmYXJtbmFtZQRuYW1lD25vdGlmeV9pZ25vcmVfcwACD2NvbGxlY3Rpb25fbmFtZQRuYW1lD2F1dGhvcml6ZWRfdXNlcgRuYW1lCG9wZW5mYXJtAAIEdXNlcgRuYW1lCGZhcm1uYW1lBG5hbWUIcGZwZmFybXMAAwhhc3NldF9pZAZ1aW50NjQGd2FsbGV0BG5hbWUKbGFzdHBheW91dAZ1aW50NjQFcG9vbHMADgJJRAZ1aW50NjQIcG9vbG5hbWUEbmFtZQdjcmVhdG9yBG5hbWULc3RrY29udHJhY3QEbmFtZQhjb250cmFjdARuYW1lCHJ3ZHRva2VuBnN0cmluZwhwb29sc2l6ZQVhc3NldAx0b2tlbnRvc3Rha2UGc3ltYm9sCW1pbmFtb3VudAZ1aW50NjQHbWludGltZQZ1aW50NjQHZW5kZGF0ZQZ1aW50NjQEbG9nbwZzdHJpbmcMaG91cmx5cmV3YXJkBWFzc2V0C3RvdGFsc3Rha2VkBWFzc2V0CXBvb2xzY29weQADAklEBnVpbnQ2NAhwb29sbmFtZQRuYW1lC2xhc3RfdXBkYXRlBnVpbnQ2NAlyZW1vdmVjb2wAAwR1c2VyBG5hbWUIZmFybW5hbWUEbmFtZQpjb2xsZWN0aW9uBG5hbWUMcmVtb3ZlbmN0ZW1wAAMEdXNlcgRuYW1lCGZhcm1uYW1lBG5hbWUHdGVtcF9pZAZ1aW50NjQLcmVtb3ZldGVtcGwAAwR1c2VyBG5hbWUIZmFybW5hbWUEbmFtZQd0ZW1wX2lkBnVpbnQ2NApybXZjb2xhdXRoAAMEdXNlcgRuYW1lCGZhcm1uYW1lBG5hbWUKY29sbGVjdGlvbgRuYW1lC3JtdmR5bmFtaWN0AAMEdXNlcgRuYW1lCGZhcm1uYW1lBG5hbWUHdGVtcF9pZAZ1aW50NjQLc2V0ZHluYW1pY3QABQR1c2VyBG5hbWUIZmFybW5hbWUEbmFtZQd0ZW1wX2lkBnVpbnQ2NA1ob3VybHlfcmV3YXJkBWFzc2V0D2NvbGxlY3Rpb25fbmFtZQRuYW1lC3NldGZhcm1sb2dvAAIIZmFybW5hbWUEbmFtZQlpcGZzX2hhc2gGc3RyaW5nDHNldGZhcm11bmxvYwAEBmNhbGxlcgRuYW1lBHVzZXIEbmFtZQhmYXJtbmFtZQRuYW1lCnVubG9ja3RpbWUGdWludDY0CnNldG1pbmRheXMAAghmYXJtbmFtZQRuYW1lEm1pbmltdW1fc3Rha2VfREFZUwZ1aW50NjQLc2V0cG9vbGRheXMAAghwb29sbmFtZQRuYW1lEm1pbmltdW1fc3Rha2VfREFZUwZ1aW50NjQLc2V0cG9vbGxvZ28AAghwb29sbmFtZQRuYW1lCWlwZnNfaGFzaAZzdHJpbmcMc2V0cG9vbHVubG9jAAQGY2FsbGVyBG5hbWUEdXNlcgRuYW1lCHBvb2xuYW1lBG5hbWUKdW5sb2NrdGltZQZ1aW50NjQMc2tpcF9mYXJtc19zAAEIZmFybW5hbWUEbmFtZQtzdGFrZWJhY2t1cAALAklEBnVpbnQ2NAh1c2VybmFtZQRuYW1lCGZhcm1uYW1lBG5hbWUJY2xhaW1hYmxlBWFzc2V0CGNvbnRyYWN0BG5hbWUGYXNzZXRzCHVpbnQ2NFtdEGFzc2V0c190b19hc3NlcnQIdWludDY0W10LdG90YWxzdGFrZWQGdWludDE2CnVubG9ja3RpbWUGdWludDY0BnN0YXR1cwV1aW50OApyYW1iYWxhbmNlBWFzc2V0DHN0YWtlbm9uY3VzdAADBHVzZXIEbmFtZQhmYXJtbmFtZQRuYW1lD2Fzc2V0c190b19zdGFrZQh1aW50NjRbXQhzdGFrZXJ6egALAklEBnVpbnQ2NAh1c2VybmFtZQRuYW1lCGZhcm1uYW1lBG5hbWUJY2xhaW1hYmxlBWFzc2V0CGNvbnRyYWN0BG5hbWUGYXNzZXRzCHVpbnQ2NFtdEGFzc2V0c190b19hc3NlcnQIdWludDY0W10LdG90YWxzdGFrZWQGdWludDE2CnVubG9ja3RpbWUGdWludDY0BnN0YXR1cwV1aW50OApyYW1iYWxhbmNlBWFzc2V0C3N0YWtldG9rZW5zAAIEdXNlcgRuYW1lCHBvb2xuYW1lBG5hbWUMdG1wY2xvc2VmYXJtAAIEdXNlcgRuYW1lCGZhcm1uYW1lBG5hbWUGdG9rZW5zAAkCSUQGdWludDY0CHBvb2xuYW1lBG5hbWUEdXNlcgRuYW1lDGFtb3VudHN0YWtlZAVhc3NldAljbGFpbWFibGUFYXNzZXQLcndkY29udHJhY3QEbmFtZQhjb250cmFjdARuYW1lB2JhbGFuY2UFYXNzZXQKdW5sb2NrdGltZQZ1aW50NjQJdW5iYW51c2VyAAINdXNlcl90b191bmJhbgRuYW1lCGZhcm1uYW1lBG5hbWUMdW5zdGFrYWxsdGtuAAIEdXNlcgRuYW1lCHBvb2xuYW1lBG5hbWUHdW5zdGFrZQADCGFzc2V0X2lkBnVpbnQ2NAR1c2VyBG5hbWUIZmFybW5hbWUEbmFtZQp1bnN0YWtlYWxsAAIEdXNlcgRuYW1lCGZhcm1uYW1lBG5hbWUMdW5zdGFrZWFsbG5jAAIEdXNlcgRuYW1lCGZhcm1uYW1lBG5hbWULdW5zdGFrZW1hbnkAAwlhc3NldF9pZHMIdWludDY0W10EdXNlcgRuYW1lCGZhcm1uYW1lBG5hbWUMdW5zdGFrZW11bHRpAAQLd2hvX2FyZV95b3UEbmFtZQhxdWFudGl0eQZ1aW50NjQPdXNlcl90b191bnN0YWtlBG5hbWUIZmFybW5hbWUEbmFtZQx1bnN0YWtldG9rZW4AAwZhbW91bnQFYXNzZXQEdXNlcgRuYW1lCHBvb2xuYW1lBG5hbWUMdW5zdGtub25jdXN0AAMEdXNlcgRuYW1lCGZhcm1uYW1lBG5hbWURYXNzZXRzX3RvX3Vuc3Rha2UIdWludDY0W10KdXBkYXRlZmFybQABC2Zhcm1fbnVtYmVyBnVpbnQ2NAp1cGRhdGVwb29sAAELcG9vbF9udW1iZXIGdWludDY0C3VwZHRhcGVmYXJtAAMEdXNlcgRuYW1lC2xvd2VyX2JvdW5kBnVpbnQ2NAt1cHBlcl9ib3VuZAZ1aW50NjQLdXBkdHBmcGZhcm0AAwR1c2VyBG5hbWULbG93ZXJfYm91bmQGdWludDY0C3VwcGVyX2JvdW5kBnVpbnQ2NAd3YXhhcGVzAAMIYXNzZXRfaWQGdWludDY0BndhbGxldARuYW1lCmxhc3RwYXlvdXQGdWludDY0DHdheGRhb3BvaW50cwACCHVzZXJuYW1lBG5hbWUOcG9pbnRzX2JhbGFuY2UGdWludDY0CXdoaXRlbGlzdAABCHVzZXJuYW1lBnVpbnQ2NEAAQMvaRIpSMgphZGRjb2xhdXRoAAAAUJdO5lIyCWFkZGlnbm9yZQAAAKhSZTRTMglhZGRuY3RlbXAAAACIFHE1UzIJYWRkbmV3Y29sAAAAAHk6WlMyCGFkZHBvaW50AADkNas6iFMyC2FkZHNraXBmYXJtAAAAALFKlVMyCGFkZHRlbXBsAAAUNBnnqzA2C2Fzc2VydHN0YWtlAAAAAOAqrKc5B2JhbnVzZXIAgKtUOSUDoz4MYnVsa2FkZHRlbXBzAADwVZNTiFRDC2NoZWNrb3duZXJzAAAAADEa6UxECGNsYWltYWxsABAprTEa6UxEDGNsYWltYWxscG9vbAAwFaS5RulMRAxjbGFpbWxwdG9rZW4AkPiNlFbpTEQMY2xhaW1wb29scndkAIDTNVxd6UxEDGNsYWltcmV3YXJkcwAAgLxmqWzURQpjcmVhdGVmYXJtAACAvGaprKJKCmRlbGV0ZWZhcm0AcNWc5iSTXVIMZWRpdGFkYmFubmVyAHCVN1VXlF1SDGVkaXRjcHVwYXllcgAAIkXympVdUgtlZGl0ZmFybWNvbABAGY3ympVdUgxlZGl0ZmFybWxvZ28AAACQ1yyfq1QJZW1wdHlmYXJtAAAAiJRWn6tUCWVtcHR5cG9vbACAq1RZJR1RVwxleGNsdWRldGVtcHMAAIC8ZqWpclcKZXh0ZW5kZmFybQAAQKS0pqlyVwpleHRlbmRwb29sAJDMVXOak910DGluaXRiYW5uZXJhZAAAADZHqpjddAppbml0bGVtYmFzABAprZLeBZGDDGtpY2tmcm9tcG9vbAAAAAB+GgmRgwhraWNrbWFueQAAAABXYQ2RgwhraWNrdXNlcgAAAJDXLLWNiglsZWF2ZWZhcm0AAIC8ZvnlEpUKbW9kaWZ5ZmFybQAAgIpu0Vu5mgpuZXdwcm9maWxlAAAAAPKaNVWlCG9wZW5mYXJtAAAAiBSpTaW6CXJlbW92ZWNvbABQpcpoqk2lugxyZW1vdmVuY3RlbXAAAGKVKqtNpboLcmVtb3ZldGVtcGwAAEDL2kSKtrwKcm12Y29sYXV0aAAAMnLSTJ+2vAtybXZkeW5hbWljdAAAMnLSTJ+ywgtzZXRkeW5hbWljdAAAKKNRXrOywgtzZXRmYXJtbG9nbwCAaJxaXrOywgxzZXRmYXJtdW5sb2MAAAD2Jk0ns8IKc2V0bWluZGF5cwAAsDcpUlqzwgtzZXRwb29sZGF5cwAAKKMxUlqzwgtzZXRwb29sbG9nbwCAaJw6UlqzwgxzZXRwb29sdW5sb2MAkLFGk04FTcYMc3Rha2Vub25jdXN0AADwVJBmBU3GC3N0YWtldG9rZW5zACCvWQrTiKrMDHRtcGNsb3NlZmFybQAAALgK62nO1Al1bmJhbnVzZXIAMGGO0UCT8dQMdW5zdGFrYWxsdGtuAAAAAEBBk/HUB3Vuc3Rha2UAAECMRkGT8dQKdW5zdGFrZWFsbACAZoxGQZPx1Ax1bnN0YWtlYWxsbmMAAPw0UkGT8dQLdW5zdGFrZW1hbnkA4HLUUkGT8dQMdW5zdGFrZW11bHRpADAVpFlBk/HUDHVuc3Rha2V0b2tlbgCQsUaTTpjx1Ax1bnN0a25vbmN1c3QAAIC8ZqlsUtUKdXBkYXRlZmFybQAAQKS0qmxS1Qp1cGRhdGVwb29sAADkNUtVk1PVC3VwZHRhcGVmYXJtAADkNauumlPVC3VwZHRwZnBmYXJtABgAcFYYm0tRNANpNjQAAAthbGNvcmFzc2V0cwAAwMlcNac5A2k2NAAACWJhbm5lcmFkcwAAyNhFiEw8A2k2NAAACWJsYWNrbGlzdABwpLQmhWlEA2k2NAAAC2Nsb3NlZHBvb2xzgFV0i94qr1kDaTY0AAAMZmFybXByb2ZpbGVzAAAAAAAsr1kDaTY0AAAFZmFybXMAAPCVIiyvWQNpNjQAAAlmYXJtc2NvcHkAAFBVJyyvWQNpNjQAAAlmYXJtc2R1cGWAVTaxyiyvWQNpNjQAAAxmYXJtdG1wbGF0ZXMAAABYOhNRjQNpNjQAAAhscGNsYWltcwAAAAAjd7OSA2k2NAAAB21ldHJpY3MAsMomVqkymgNpNjQAAAtuY3RlbXBsYXRlcxCNSzRjjSadA2k2NAAADG5vbmN1c3RvZGlhbKAuncz55TKdA2k2NAAAD25vdGlmeV9pZ25vcmVfcwAAAFhes+qqA2k2NAAACHBmcGZhcm1zAAAAAAAcKa0DaTY0AAAFcG9vbHMAAPCVIhwprQNpNjQAAAlwb29sc2NvcHkAAMDymlUdxANpNjQAAAxza2lwX2Zhcm1zX3MAqobIHAVNxgNpNjQAAAtzdGFrZWJhY2t1cAAAAP9fBU3GA2k2NAAACHN0YWtlcnp6AAAAAOCpIM0DaTY0AAAGdG9rZW5zAAAAAKtquuEDaTY0AAAHd2F4YXBlc4DzdLRSk7rhA2k2NAAADHdheGRhb3BvaW50cwAAyNhFlV3jA2k2NAAACXdoaXRlbGlzdAAAAAAA'
)
export const abi = ABI.from(abiBlob)
export namespace Types {
    @Struct.type('NON_CUSTODIAL_TEMPLATE')
    export class NON_CUSTODIAL_TEMPLATE extends Struct {
        @Struct.field(Name)
        declare collection_name: Name
        @Struct.field(UInt64)
        declare template_id: UInt64
        @Struct.field(Asset)
        declare hourly_reward: Asset
        @Struct.field(Float64)
        declare multiplier: Float64
    }
    @Struct.type('STAKEABLE_COLLECTION')
    export class STAKEABLE_COLLECTION extends Struct {
        @Struct.field(Name)
        declare collection_name: Name
        @Struct.field(UInt8)
        declare is_authorized: UInt8
    }
    @Struct.type('STAKEABLE_TEMPLATE')
    export class STAKEABLE_TEMPLATE extends Struct {
        @Struct.field(Name)
        declare collection_name: Name
        @Struct.field(UInt64)
        declare template_id: UInt64
        @Struct.field(Asset)
        declare hourly_reward: Asset
    }
    @Struct.type('WAXAPE')
    export class WAXAPE extends Struct {
        @Struct.field(UInt64)
        declare asset_id: UInt64
        @Struct.field(Name)
        declare owner: Name
    }
    @Struct.type('addcolauth')
    export class addcolauth extends Struct {
        @Struct.field(Name)
        declare user: Name
        @Struct.field(Name)
        declare farmname: Name
        @Struct.field(Name)
        declare collection: Name
    }
    @Struct.type('addignore')
    export class addignore extends Struct {
        @Struct.field(Name)
        declare authorized_user: Name
        @Struct.field(Name)
        declare collection_name: Name
    }
    @Struct.type('addnctemp')
    export class addnctemp extends Struct {
        @Struct.field(Name)
        declare user: Name
        @Struct.field(Name)
        declare farmname: Name
        @Struct.field(NON_CUSTODIAL_TEMPLATE)
        declare template_info: NON_CUSTODIAL_TEMPLATE
    }
    @Struct.type('addnewcol')
    export class addnewcol extends Struct {
        @Struct.field(Name)
        declare user: Name
        @Struct.field(Name)
        declare farmname: Name
        @Struct.field(Name)
        declare collection: Name
    }
    @Struct.type('addpoint')
    export class addpoint extends Struct {
        @Struct.field(Name)
        declare authorized_user: Name
        @Struct.field(Name)
        declare point_receiver: Name
    }
    @Struct.type('addskipfarm')
    export class addskipfarm extends Struct {
        @Struct.field(Name)
        declare authorized_user: Name
        @Struct.field(Name)
        declare farmname: Name
    }
    @Struct.type('addtempl')
    export class addtempl extends Struct {
        @Struct.field(Name)
        declare user: Name
        @Struct.field(Name)
        declare farmname: Name
        @Struct.field(UInt64, {array: true})
        declare temp_ids: UInt64[]
    }
    @Struct.type('alcorassets')
    export class alcorassets extends Struct {
        @Struct.field(Asset.Symbol)
        declare symbol: Asset.Symbol
        @Struct.field(UInt64)
        declare total_balance: UInt64
        @Struct.field(Asset.Symbol)
        declare asset_1_symbol: Asset.Symbol
        @Struct.field(Name)
        declare asset_1_contract: Name
        @Struct.field(UInt64)
        declare asset_1_amount: UInt64
        @Struct.field(UInt64)
        declare asset_1_amount_sent: UInt64
        @Struct.field(Asset.Symbol)
        declare asset_2_symbol: Asset.Symbol
        @Struct.field(Name)
        declare asset_2_contract: Name
        @Struct.field(UInt64)
        declare asset_2_amount: UInt64
        @Struct.field(UInt64)
        declare asset_2_amount_sent: UInt64
    }
    @Struct.type('assertstake')
    export class assertstake extends Struct {
        @Struct.field(Name)
        declare user: Name
        @Struct.field(Name)
        declare farmname: Name
        @Struct.field(UInt64, {array: true})
        declare assets_to_assert: UInt64[]
    }
    @Struct.type('bannerads')
    export class bannerads extends Struct {
        @Struct.field(UInt64)
        declare time: UInt64
        @Struct.field(Name)
        declare user: Name
        @Struct.field('string', {array: true})
        declare info: string[]
    }
    @Struct.type('banuser')
    export class banuser extends Struct {
        @Struct.field(Name)
        declare farm_owner: Name
        @Struct.field(Name)
        declare user_to_ban: Name
        @Struct.field(Name)
        declare farmname: Name
    }
    @Struct.type('blacklist')
    export class blacklist extends Struct {
        @Struct.field(UInt64)
        declare ID: UInt64
        @Struct.field(Name)
        declare username: Name
    }
    @Struct.type('bulkaddtemps')
    export class bulkaddtemps extends Struct {
        @Struct.field(Name)
        declare user: Name
        @Struct.field(Name)
        declare farmname: Name
        @Struct.field(STAKEABLE_TEMPLATE, {array: true})
        declare templates: STAKEABLE_TEMPLATE[]
    }
    @Struct.type('checkowners')
    export class checkowners extends Struct {}
    @Struct.type('claimall')
    export class claimall extends Struct {
        @Struct.field(Name)
        declare user: Name
    }
    @Struct.type('claimallpool')
    export class claimallpool extends Struct {
        @Struct.field(Name)
        declare user: Name
    }
    @Struct.type('claimlptoken')
    export class claimlptoken extends Struct {
        @Struct.field(Name)
        declare user: Name
        @Struct.field(Name)
        declare poolname: Name
    }
    @Struct.type('claimpoolrwd')
    export class claimpoolrwd extends Struct {
        @Struct.field(Name)
        declare pool: Name
        @Struct.field(Name)
        declare user: Name
    }
    @Struct.type('claimrewards')
    export class claimrewards extends Struct {
        @Struct.field(Name)
        declare farm: Name
        @Struct.field(Name)
        declare user: Name
    }
    @Struct.type('closedpools')
    export class closedpools extends Struct {
        @Struct.field(Name)
        declare pool: Name
    }
    @Struct.type('createfarm')
    export class createfarm extends Struct {
        @Struct.field(Name)
        declare user: Name
        @Struct.field(Name)
        declare farmname: Name
        @Struct.field('string')
        declare rewardtoken: string
        @Struct.field('string')
        declare precision: string
        @Struct.field(Name)
        declare rewardcontract: Name
        @Struct.field(Name)
        declare collectionToStake: Name
        @Struct.field(Name)
        declare schemaToStake: Name
        @Struct.field('string')
        declare ipfs: string
        @Struct.field(UInt64)
        declare endtime: UInt64
        @Struct.field(UInt64)
        declare mintime: UInt64
        @Struct.field(Name)
        declare farmtype: Name
        @Struct.field('string')
        declare template_csv: string
        @Struct.field(Name)
        declare reward_type: Name
        @Struct.field(Float64)
        declare decimal_hourly_cap: Float64
    }
    @Struct.type('deletefarm')
    export class deletefarm extends Struct {
        @Struct.field(Name)
        declare user: Name
        @Struct.field(Name)
        declare farmname: Name
    }
    @Struct.type('editadbanner')
    export class editadbanner extends Struct {
        @Struct.field(Name)
        declare user: Name
        @Struct.field(Name)
        declare banner_owner: Name
        @Struct.field(UInt64)
        declare start_time: UInt64
        @Struct.field('string')
        declare ipfs_hash: string
        @Struct.field('string')
        declare website_url: string
        @Struct.field(UInt64)
        declare amount_of_days: UInt64
    }
    @Struct.type('editcpupayer')
    export class editcpupayer extends Struct {
        @Struct.field(Name)
        declare user: Name
        @Struct.field(Name)
        declare farm: Name
        @Struct.field(Name)
        declare new_cpu_payer: Name
    }
    @Struct.type('editfarmcol')
    export class editfarmcol extends Struct {
        @Struct.field(Name)
        declare user: Name
        @Struct.field(Name)
        declare new_col: Name
        @Struct.field(Name)
        declare farm: Name
    }
    @Struct.type('editfarmlogo')
    export class editfarmlogo extends Struct {
        @Struct.field(Name)
        declare user: Name
        @Struct.field(Name)
        declare farmname: Name
        @Struct.field('string')
        declare avatar_ipfs_hash: string
    }
    @Struct.type('emptyfarm')
    export class emptyfarm extends Struct {
        @Struct.field(Name)
        declare who_are_you: Name
        @Struct.field(Name)
        declare receiver: Name
        @Struct.field(Name)
        declare farmname: Name
    }
    @Struct.type('emptypool')
    export class emptypool extends Struct {
        @Struct.field(Name)
        declare who_are_you: Name
        @Struct.field(Name)
        declare poolname: Name
        @Struct.field(Name)
        declare receiver: Name
    }
    @Struct.type('excludetemps')
    export class excludetemps extends Struct {
        @Struct.field(Name)
        declare authorized_user: Name
        @Struct.field(Name)
        declare farm_name: Name
        @Struct.field(UInt64, {array: true})
        declare templates_to_exclude: UInt64[]
    }
    @Struct.type('extendfarm')
    export class extendfarm extends Struct {
        @Struct.field(Name)
        declare farmname: Name
        @Struct.field(UInt64)
        declare endtime: UInt64
    }
    @Struct.type('extendpool')
    export class extendpool extends Struct {
        @Struct.field(Name)
        declare poolname: Name
        @Struct.field(UInt64)
        declare days_to_add: UInt64
    }
    @Struct.type('farmprofiles')
    export class farmprofiles extends Struct {
        @Struct.field(UInt64)
        declare ID: UInt64
        @Struct.field(Name)
        declare farmname: Name
        @Struct.field(Name)
        declare author: Name
        @Struct.field('string')
        declare description: string
        @Struct.field('string')
        declare telegram: string
        @Struct.field('string')
        declare discord: string
        @Struct.field('string')
        declare twitter: string
        @Struct.field('string')
        declare website: string
        @Struct.field('string')
        declare latest_drop: string
        @Struct.field('string')
        declare image1: string
        @Struct.field('string')
        declare image2: string
        @Struct.field('string')
        declare image3: string
        @Struct.field('string')
        declare whitelisted: string
    }
    @Struct.type('farms')
    export class farms extends Struct {
        @Struct.field(UInt64)
        declare ID: UInt64
        @Struct.field(Name)
        declare farmname: Name
        @Struct.field(Name)
        declare creator: Name
        @Struct.field('string')
        declare rewardtoken: string
        @Struct.field(Name)
        declare contract: Name
        @Struct.field(Name)
        declare collection: Name
        @Struct.field(Name)
        declare schema: Name
        @Struct.field(Asset)
        declare poolsize: Asset
        @Struct.field(UInt64)
        declare mintime: UInt64
        @Struct.field(UInt64)
        declare enddate: UInt64
        @Struct.field('string')
        declare logo: string
        @Struct.field(Asset)
        declare hourlyreward: Asset
        @Struct.field(UInt64)
        declare totalstaked: UInt64
        @Struct.field(Name)
        declare farmtype: Name
        @Struct.field(UInt64, {array: true})
        declare templates: UInt64[]
        @Struct.field(UInt32)
        declare template_limit: UInt32
        @Struct.field(UInt64)
        declare lastupdate: UInt64
        @Struct.field(Name)
        declare reward_type: Name
        @Struct.field(UInt64)
        declare hourly_cap: UInt64
        @Struct.field(STAKEABLE_COLLECTION, {array: true})
        declare collections: STAKEABLE_COLLECTION[]
        @Struct.field(UInt8)
        declare max_bonus_pools: UInt8
        @Struct.field(UInt8)
        declare allow_new_members: UInt8
        @Struct.field(Name)
        declare cpu_payer: Name
        @Struct.field(UInt64)
        declare time_created: UInt64
        @Struct.field(UInt8)
        declare tier: UInt8
    }
    @Struct.type('farmscopy')
    export class farmscopy extends Struct {
        @Struct.field(UInt64)
        declare ID: UInt64
        @Struct.field(Name)
        declare farmname: Name
    }
    @Struct.type('farmsdupe')
    export class farmsdupe extends Struct {
        @Struct.field(UInt64)
        declare ID: UInt64
        @Struct.field(Name)
        declare farmname: Name
        @Struct.field(Name)
        declare creator: Name
        @Struct.field('string')
        declare rewardtoken: string
        @Struct.field(Name)
        declare contract: Name
        @Struct.field(Name)
        declare collection: Name
        @Struct.field(Name)
        declare schema: Name
        @Struct.field(Asset)
        declare poolsize: Asset
        @Struct.field(UInt64)
        declare mintime: UInt64
        @Struct.field(UInt64)
        declare enddate: UInt64
        @Struct.field('string')
        declare logo: string
        @Struct.field(Asset)
        declare hourlyreward: Asset
        @Struct.field(UInt64)
        declare totalstaked: UInt64
        @Struct.field(Name)
        declare farmtype: Name
        @Struct.field(UInt64, {array: true})
        declare templates: UInt64[]
        @Struct.field(UInt32)
        declare template_limit: UInt32
        @Struct.field(UInt64)
        declare lastupdate: UInt64
        @Struct.field(Name)
        declare reward_type: Name
        @Struct.field(UInt64)
        declare hourly_cap: UInt64
    }
    @Struct.type('farmtmplates')
    export class farmtmplates extends Struct {
        @Struct.field(UInt64)
        declare template_id: UInt64
        @Struct.field(Name)
        declare collection: Name
        @Struct.field(Asset)
        declare reward_amount: Asset
        @Struct.field(Name)
        declare contract: Name
    }
    @Struct.type('initbannerad')
    export class initbannerad extends Struct {
        @Struct.field(UInt64)
        declare start_time_of_first_ad: UInt64
        @Struct.field(UInt64)
        declare amount_of_slots: UInt64
        @Struct.field(UInt64)
        declare hours_per_slot: UInt64
    }
    @Struct.type('initlembas')
    export class initlembas extends Struct {
        @Struct.field(Name)
        declare user: Name
        @Struct.field(WAXAPE, {array: true})
        declare assets: WAXAPE[]
    }
    @Struct.type('kickfrompool')
    export class kickfrompool extends Struct {
        @Struct.field(Name)
        declare user_to_kick: Name
        @Struct.field(Name)
        declare poolname: Name
    }
    @Struct.type('kickmany')
    export class kickmany extends Struct {
        @Struct.field(Name)
        declare user: Name
        @Struct.field(UInt64)
        declare quantity_of_users: UInt64
        @Struct.field(Name)
        declare farmname: Name
    }
    @Struct.type('kickuser')
    export class kickuser extends Struct {
        @Struct.field(Name)
        declare user_to_kick: Name
        @Struct.field(Name)
        declare farmname: Name
    }
    @Struct.type('leavefarm')
    export class leavefarm extends Struct {
        @Struct.field(Name)
        declare user: Name
        @Struct.field(Name)
        declare farm: Name
    }
    @Struct.type('lpclaims')
    export class lpclaims extends Struct {
        @Struct.field(Name)
        declare user: Name
        @Struct.field(Asset, {array: true})
        declare amounts_received: Asset[]
    }
    @Struct.type('metrics')
    export class metrics extends Struct {
        @Struct.field(UInt64)
        declare ID: UInt64
        @Struct.field('string')
        declare metric: string
        @Struct.field(UInt64)
        declare counter: UInt64
    }
    @Struct.type('modifyfarm')
    export class modifyfarm extends Struct {
        @Struct.field(Name)
        declare farmname: Name
        @Struct.field(Name)
        declare schema: Name
        @Struct.field(Name)
        declare farm_type: Name
        @Struct.field(Name)
        declare reward_type: Name
        @Struct.field(UInt64)
        declare hourly_cap: UInt64
        @Struct.field(UInt64)
        declare expiration: UInt64
        @Struct.field(UInt64)
        declare minimum_stake_DAYS: UInt64
        @Struct.field('string')
        declare logo: string
    }
    @Struct.type('nctemplates')
    export class nctemplates extends Struct {
        @Struct.field(UInt64)
        declare template_id: UInt64
        @Struct.field(Name)
        declare collection: Name
        @Struct.field(Asset)
        declare reward_amount: Asset
        @Struct.field(Name)
        declare contract: Name
        @Struct.field(Float64)
        declare multiplier: Float64
    }
    @Struct.type('newprofile')
    export class newprofile extends Struct {
        @Struct.field(Name)
        declare user: Name
        @Struct.field(Name)
        declare farmname: Name
        @Struct.field('string')
        declare description: string
        @Struct.field('string')
        declare telegram: string
        @Struct.field('string')
        declare discord: string
        @Struct.field('string')
        declare twitter: string
        @Struct.field('string')
        declare website: string
        @Struct.field('string')
        declare latest_drop: string
        @Struct.field('string')
        declare image1: string
        @Struct.field('string')
        declare image2: string
        @Struct.field('string')
        declare image3: string
    }
    @Struct.type('noncustodial')
    export class noncustodial extends Struct {
        @Struct.field(UInt64)
        declare asset_id: UInt64
        @Struct.field(Float64)
        declare staking_power: Float64
        @Struct.field(UInt64)
        declare recovery_interals_left: UInt64
        @Struct.field(Name)
        declare wallet: Name
        @Struct.field(Name)
        declare farmname: Name
    }
    @Struct.type('notify_ignore_s')
    export class notify_ignore_s extends Struct {
        @Struct.field(Name)
        declare collection_name: Name
        @Struct.field(Name)
        declare authorized_user: Name
    }
    @Struct.type('openfarm')
    export class openfarm extends Struct {
        @Struct.field(Name)
        declare user: Name
        @Struct.field(Name)
        declare farmname: Name
    }
    @Struct.type('pfpfarms')
    export class pfpfarms extends Struct {
        @Struct.field(UInt64)
        declare asset_id: UInt64
        @Struct.field(Name)
        declare wallet: Name
        @Struct.field(UInt64)
        declare lastpayout: UInt64
    }
    @Struct.type('pools')
    export class pools extends Struct {
        @Struct.field(UInt64)
        declare ID: UInt64
        @Struct.field(Name)
        declare poolname: Name
        @Struct.field(Name)
        declare creator: Name
        @Struct.field(Name)
        declare stkcontract: Name
        @Struct.field(Name)
        declare contract: Name
        @Struct.field('string')
        declare rwdtoken: string
        @Struct.field(Asset)
        declare poolsize: Asset
        @Struct.field(Asset.Symbol)
        declare tokentostake: Asset.Symbol
        @Struct.field(UInt64)
        declare minamount: UInt64
        @Struct.field(UInt64)
        declare mintime: UInt64
        @Struct.field(UInt64)
        declare enddate: UInt64
        @Struct.field('string')
        declare logo: string
        @Struct.field(Asset)
        declare hourlyreward: Asset
        @Struct.field(Asset)
        declare totalstaked: Asset
    }
    @Struct.type('poolscopy')
    export class poolscopy extends Struct {
        @Struct.field(UInt64)
        declare ID: UInt64
        @Struct.field(Name)
        declare poolname: Name
        @Struct.field(UInt64)
        declare last_update: UInt64
    }
    @Struct.type('removecol')
    export class removecol extends Struct {
        @Struct.field(Name)
        declare user: Name
        @Struct.field(Name)
        declare farmname: Name
        @Struct.field(Name)
        declare collection: Name
    }
    @Struct.type('removenctemp')
    export class removenctemp extends Struct {
        @Struct.field(Name)
        declare user: Name
        @Struct.field(Name)
        declare farmname: Name
        @Struct.field(UInt64)
        declare temp_id: UInt64
    }
    @Struct.type('removetempl')
    export class removetempl extends Struct {
        @Struct.field(Name)
        declare user: Name
        @Struct.field(Name)
        declare farmname: Name
        @Struct.field(UInt64)
        declare temp_id: UInt64
    }
    @Struct.type('rmvcolauth')
    export class rmvcolauth extends Struct {
        @Struct.field(Name)
        declare user: Name
        @Struct.field(Name)
        declare farmname: Name
        @Struct.field(Name)
        declare collection: Name
    }
    @Struct.type('rmvdynamict')
    export class rmvdynamict extends Struct {
        @Struct.field(Name)
        declare user: Name
        @Struct.field(Name)
        declare farmname: Name
        @Struct.field(UInt64)
        declare temp_id: UInt64
    }
    @Struct.type('setdynamict')
    export class setdynamict extends Struct {
        @Struct.field(Name)
        declare user: Name
        @Struct.field(Name)
        declare farmname: Name
        @Struct.field(UInt64)
        declare temp_id: UInt64
        @Struct.field(Asset)
        declare hourly_reward: Asset
        @Struct.field(Name)
        declare collection_name: Name
    }
    @Struct.type('setfarmlogo')
    export class setfarmlogo extends Struct {
        @Struct.field(Name)
        declare farmname: Name
        @Struct.field('string')
        declare ipfs_hash: string
    }
    @Struct.type('setfarmunloc')
    export class setfarmunloc extends Struct {
        @Struct.field(Name)
        declare caller: Name
        @Struct.field(Name)
        declare user: Name
        @Struct.field(Name)
        declare farmname: Name
        @Struct.field(UInt64)
        declare unlocktime: UInt64
    }
    @Struct.type('setmindays')
    export class setmindays extends Struct {
        @Struct.field(Name)
        declare farmname: Name
        @Struct.field(UInt64)
        declare minimum_stake_DAYS: UInt64
    }
    @Struct.type('setpooldays')
    export class setpooldays extends Struct {
        @Struct.field(Name)
        declare poolname: Name
        @Struct.field(UInt64)
        declare minimum_stake_DAYS: UInt64
    }
    @Struct.type('setpoollogo')
    export class setpoollogo extends Struct {
        @Struct.field(Name)
        declare poolname: Name
        @Struct.field('string')
        declare ipfs_hash: string
    }
    @Struct.type('setpoolunloc')
    export class setpoolunloc extends Struct {
        @Struct.field(Name)
        declare caller: Name
        @Struct.field(Name)
        declare user: Name
        @Struct.field(Name)
        declare poolname: Name
        @Struct.field(UInt64)
        declare unlocktime: UInt64
    }
    @Struct.type('skip_farms_s')
    export class skip_farms_s extends Struct {
        @Struct.field(Name)
        declare farmname: Name
    }
    @Struct.type('stakebackup')
    export class stakebackup extends Struct {
        @Struct.field(UInt64)
        declare ID: UInt64
        @Struct.field(Name)
        declare username: Name
        @Struct.field(Name)
        declare farmname: Name
        @Struct.field(Asset)
        declare claimable: Asset
        @Struct.field(Name)
        declare contract: Name
        @Struct.field(UInt64, {array: true})
        declare assets: UInt64[]
        @Struct.field(UInt64, {array: true})
        declare assets_to_assert: UInt64[]
        @Struct.field(UInt16)
        declare totalstaked: UInt16
        @Struct.field(UInt64)
        declare unlocktime: UInt64
        @Struct.field(UInt8)
        declare status: UInt8
        @Struct.field(Asset)
        declare rambalance: Asset
    }
    @Struct.type('stakenoncust')
    export class stakenoncust extends Struct {
        @Struct.field(Name)
        declare user: Name
        @Struct.field(Name)
        declare farmname: Name
        @Struct.field(UInt64, {array: true})
        declare assets_to_stake: UInt64[]
    }
    @Struct.type('stakerzz')
    export class stakerzz extends Struct {
        @Struct.field(UInt64)
        declare ID: UInt64
        @Struct.field(Name)
        declare username: Name
        @Struct.field(Name)
        declare farmname: Name
        @Struct.field(Asset)
        declare claimable: Asset
        @Struct.field(Name)
        declare contract: Name
        @Struct.field(UInt64, {array: true})
        declare assets: UInt64[]
        @Struct.field(UInt64, {array: true})
        declare assets_to_assert: UInt64[]
        @Struct.field(UInt16)
        declare totalstaked: UInt16
        @Struct.field(UInt64)
        declare unlocktime: UInt64
        @Struct.field(UInt8)
        declare status: UInt8
        @Struct.field(Asset)
        declare rambalance: Asset
    }
    @Struct.type('staketokens')
    export class staketokens extends Struct {
        @Struct.field(Name)
        declare user: Name
        @Struct.field(Name)
        declare poolname: Name
    }
    @Struct.type('tmpclosefarm')
    export class tmpclosefarm extends Struct {
        @Struct.field(Name)
        declare user: Name
        @Struct.field(Name)
        declare farmname: Name
    }
    @Struct.type('tokens')
    export class tokens extends Struct {
        @Struct.field(UInt64)
        declare ID: UInt64
        @Struct.field(Name)
        declare poolname: Name
        @Struct.field(Name)
        declare user: Name
        @Struct.field(Asset)
        declare amountstaked: Asset
        @Struct.field(Asset)
        declare claimable: Asset
        @Struct.field(Name)
        declare rwdcontract: Name
        @Struct.field(Name)
        declare contract: Name
        @Struct.field(Asset)
        declare balance: Asset
        @Struct.field(UInt64)
        declare unlocktime: UInt64
    }
    @Struct.type('unbanuser')
    export class unbanuser extends Struct {
        @Struct.field(Name)
        declare user_to_unban: Name
        @Struct.field(Name)
        declare farmname: Name
    }
    @Struct.type('unstakalltkn')
    export class unstakalltkn extends Struct {
        @Struct.field(Name)
        declare user: Name
        @Struct.field(Name)
        declare poolname: Name
    }
    @Struct.type('unstake')
    export class unstake extends Struct {
        @Struct.field(UInt64)
        declare asset_id: UInt64
        @Struct.field(Name)
        declare user: Name
        @Struct.field(Name)
        declare farmname: Name
    }
    @Struct.type('unstakeall')
    export class unstakeall extends Struct {
        @Struct.field(Name)
        declare user: Name
        @Struct.field(Name)
        declare farmname: Name
    }
    @Struct.type('unstakeallnc')
    export class unstakeallnc extends Struct {
        @Struct.field(Name)
        declare user: Name
        @Struct.field(Name)
        declare farmname: Name
    }
    @Struct.type('unstakemany')
    export class unstakemany extends Struct {
        @Struct.field(UInt64, {array: true})
        declare asset_ids: UInt64[]
        @Struct.field(Name)
        declare user: Name
        @Struct.field(Name)
        declare farmname: Name
    }
    @Struct.type('unstakemulti')
    export class unstakemulti extends Struct {
        @Struct.field(Name)
        declare who_are_you: Name
        @Struct.field(UInt64)
        declare quantity: UInt64
        @Struct.field(Name)
        declare user_to_unstake: Name
        @Struct.field(Name)
        declare farmname: Name
    }
    @Struct.type('unstaketoken')
    export class unstaketoken extends Struct {
        @Struct.field(Asset)
        declare amount: Asset
        @Struct.field(Name)
        declare user: Name
        @Struct.field(Name)
        declare poolname: Name
    }
    @Struct.type('unstknoncust')
    export class unstknoncust extends Struct {
        @Struct.field(Name)
        declare user: Name
        @Struct.field(Name)
        declare farmname: Name
        @Struct.field(UInt64, {array: true})
        declare assets_to_unstake: UInt64[]
    }
    @Struct.type('updatefarm')
    export class updatefarm extends Struct {
        @Struct.field(UInt64)
        declare farm_number: UInt64
    }
    @Struct.type('updatepool')
    export class updatepool extends Struct {
        @Struct.field(UInt64)
        declare pool_number: UInt64
    }
    @Struct.type('updtapefarm')
    export class updtapefarm extends Struct {
        @Struct.field(Name)
        declare user: Name
        @Struct.field(UInt64)
        declare lower_bound: UInt64
        @Struct.field(UInt64)
        declare upper_bound: UInt64
    }
    @Struct.type('updtpfpfarm')
    export class updtpfpfarm extends Struct {
        @Struct.field(Name)
        declare user: Name
        @Struct.field(UInt64)
        declare lower_bound: UInt64
        @Struct.field(UInt64)
        declare upper_bound: UInt64
    }
    @Struct.type('waxapes')
    export class waxapes extends Struct {
        @Struct.field(UInt64)
        declare asset_id: UInt64
        @Struct.field(Name)
        declare wallet: Name
        @Struct.field(UInt64)
        declare lastpayout: UInt64
    }
    @Struct.type('waxdaopoints')
    export class waxdaopoints extends Struct {
        @Struct.field(Name)
        declare username: Name
        @Struct.field(UInt64)
        declare points_balance: UInt64
    }
    @Struct.type('whitelist')
    export class whitelist extends Struct {
        @Struct.field(UInt64)
        declare username: UInt64
    }
}
export const TableMap = {
    alcorassets: Types.alcorassets,
    bannerads: Types.bannerads,
    blacklist: Types.blacklist,
    closedpools: Types.closedpools,
    farmprofiles: Types.farmprofiles,
    farms: Types.farms,
    farmscopy: Types.farmscopy,
    farmsdupe: Types.farmsdupe,
    farmtmplates: Types.farmtmplates,
    lpclaims: Types.lpclaims,
    metrics: Types.metrics,
    nctemplates: Types.nctemplates,
    noncustodial: Types.noncustodial,
    notifyignore: Types.notify_ignore_s,
    pfpfarms: Types.pfpfarms,
    pools: Types.pools,
    poolscopy: Types.poolscopy,
    skipfarms: Types.skip_farms_s,
    stakebackup: Types.stakebackup,
    stakerzz: Types.stakerzz,
    tokens: Types.tokens,
    waxapes: Types.waxapes,
    waxdaopoints: Types.waxdaopoints,
    whitelist: Types.whitelist,
}
export interface TableTypes {
    alcorassets: Types.alcorassets
    bannerads: Types.bannerads
    blacklist: Types.blacklist
    closedpools: Types.closedpools
    farmprofiles: Types.farmprofiles
    farms: Types.farms
    farmscopy: Types.farmscopy
    farmsdupe: Types.farmsdupe
    farmtmplates: Types.farmtmplates
    lpclaims: Types.lpclaims
    metrics: Types.metrics
    nctemplates: Types.nctemplates
    noncustodial: Types.noncustodial
    notifyignore: Types.notify_ignore_s
    pfpfarms: Types.pfpfarms
    pools: Types.pools
    poolscopy: Types.poolscopy
    skipfarms: Types.skip_farms_s
    stakebackup: Types.stakebackup
    stakerzz: Types.stakerzz
    tokens: Types.tokens
    waxapes: Types.waxapes
    waxdaopoints: Types.waxdaopoints
    whitelist: Types.whitelist
}
export type RowType<T> = T extends keyof TableTypes ? TableTypes[T] : any
export type TableNames = keyof TableTypes
export namespace ActionParams {
    export namespace Type {
        export interface NON_CUSTODIAL_TEMPLATE {
            collection_name: NameType
            template_id: UInt64Type
            hourly_reward: AssetType
            multiplier: Float64Type
        }
        export interface STAKEABLE_TEMPLATE {
            collection_name: NameType
            template_id: UInt64Type
            hourly_reward: AssetType
        }
        export interface WAXAPE {
            asset_id: UInt64Type
            owner: NameType
        }
    }
    export interface addcolauth {
        user: NameType
        farmname: NameType
        collection: NameType
    }
    export interface addignore {
        authorized_user: NameType
        collection_name: NameType
    }
    export interface addnctemp {
        user: NameType
        farmname: NameType
        template_info: Type.NON_CUSTODIAL_TEMPLATE
    }
    export interface addnewcol {
        user: NameType
        farmname: NameType
        collection: NameType
    }
    export interface addpoint {
        authorized_user: NameType
        point_receiver: NameType
    }
    export interface addskipfarm {
        authorized_user: NameType
        farmname: NameType
    }
    export interface addtempl {
        user: NameType
        farmname: NameType
        temp_ids: UInt64Type[]
    }
    export interface assertstake {
        user: NameType
        farmname: NameType
        assets_to_assert: UInt64Type[]
    }
    export interface banuser {
        farm_owner: NameType
        user_to_ban: NameType
        farmname: NameType
    }
    export interface bulkaddtemps {
        user: NameType
        farmname: NameType
        templates: Type.STAKEABLE_TEMPLATE[]
    }
    export interface checkowners {}
    export interface claimall {
        user: NameType
    }
    export interface claimallpool {
        user: NameType
    }
    export interface claimlptoken {
        user: NameType
        poolname: NameType
    }
    export interface claimpoolrwd {
        pool: NameType
        user: NameType
    }
    export interface claimrewards {
        farm: NameType
        user: NameType
    }
    export interface createfarm {
        user: NameType
        farmname: NameType
        rewardtoken: string
        precision: string
        rewardcontract: NameType
        collectionToStake: NameType
        schemaToStake: NameType
        ipfs: string
        endtime: UInt64Type
        mintime: UInt64Type
        farmtype: NameType
        template_csv: string
        reward_type: NameType
        decimal_hourly_cap: Float64Type
    }
    export interface deletefarm {
        user: NameType
        farmname: NameType
    }
    export interface editadbanner {
        user: NameType
        banner_owner: NameType
        start_time: UInt64Type
        ipfs_hash: string
        website_url: string
        amount_of_days: UInt64Type
    }
    export interface editcpupayer {
        user: NameType
        farm: NameType
        new_cpu_payer: NameType
    }
    export interface editfarmcol {
        user: NameType
        new_col: NameType
        farm: NameType
    }
    export interface editfarmlogo {
        user: NameType
        farmname: NameType
        avatar_ipfs_hash: string
    }
    export interface emptyfarm {
        who_are_you: NameType
        receiver: NameType
        farmname: NameType
    }
    export interface emptypool {
        who_are_you: NameType
        poolname: NameType
        receiver: NameType
    }
    export interface excludetemps {
        authorized_user: NameType
        farm_name: NameType
        templates_to_exclude: UInt64Type[]
    }
    export interface extendfarm {
        farmname: NameType
        endtime: UInt64Type
    }
    export interface extendpool {
        poolname: NameType
        days_to_add: UInt64Type
    }
    export interface initbannerad {
        start_time_of_first_ad: UInt64Type
        amount_of_slots: UInt64Type
        hours_per_slot: UInt64Type
    }
    export interface initlembas {
        user: NameType
        assets: Type.WAXAPE[]
    }
    export interface kickfrompool {
        user_to_kick: NameType
        poolname: NameType
    }
    export interface kickmany {
        user: NameType
        quantity_of_users: UInt64Type
        farmname: NameType
    }
    export interface kickuser {
        user_to_kick: NameType
        farmname: NameType
    }
    export interface leavefarm {
        user: NameType
        farm: NameType
    }
    export interface modifyfarm {
        farmname: NameType
        schema: NameType
        farm_type: NameType
        reward_type: NameType
        hourly_cap: UInt64Type
        expiration: UInt64Type
        minimum_stake_DAYS: UInt64Type
        logo: string
    }
    export interface newprofile {
        user: NameType
        farmname: NameType
        description: string
        telegram: string
        discord: string
        twitter: string
        website: string
        latest_drop: string
        image1: string
        image2: string
        image3: string
    }
    export interface openfarm {
        user: NameType
        farmname: NameType
    }
    export interface removecol {
        user: NameType
        farmname: NameType
        collection: NameType
    }
    export interface removenctemp {
        user: NameType
        farmname: NameType
        temp_id: UInt64Type
    }
    export interface removetempl {
        user: NameType
        farmname: NameType
        temp_id: UInt64Type
    }
    export interface rmvcolauth {
        user: NameType
        farmname: NameType
        collection: NameType
    }
    export interface rmvdynamict {
        user: NameType
        farmname: NameType
        temp_id: UInt64Type
    }
    export interface setdynamict {
        user: NameType
        farmname: NameType
        temp_id: UInt64Type
        hourly_reward: AssetType
        collection_name: NameType
    }
    export interface setfarmlogo {
        farmname: NameType
        ipfs_hash: string
    }
    export interface setfarmunloc {
        caller: NameType
        user: NameType
        farmname: NameType
        unlocktime: UInt64Type
    }
    export interface setmindays {
        farmname: NameType
        minimum_stake_DAYS: UInt64Type
    }
    export interface setpooldays {
        poolname: NameType
        minimum_stake_DAYS: UInt64Type
    }
    export interface setpoollogo {
        poolname: NameType
        ipfs_hash: string
    }
    export interface setpoolunloc {
        caller: NameType
        user: NameType
        poolname: NameType
        unlocktime: UInt64Type
    }
    export interface stakenoncust {
        user: NameType
        farmname: NameType
        assets_to_stake: UInt64Type[]
    }
    export interface staketokens {
        user: NameType
        poolname: NameType
    }
    export interface tmpclosefarm {
        user: NameType
        farmname: NameType
    }
    export interface unbanuser {
        user_to_unban: NameType
        farmname: NameType
    }
    export interface unstakalltkn {
        user: NameType
        poolname: NameType
    }
    export interface unstake {
        asset_id: UInt64Type
        user: NameType
        farmname: NameType
    }
    export interface unstakeall {
        user: NameType
        farmname: NameType
    }
    export interface unstakeallnc {
        user: NameType
        farmname: NameType
    }
    export interface unstakemany {
        asset_ids: UInt64Type[]
        user: NameType
        farmname: NameType
    }
    export interface unstakemulti {
        who_are_you: NameType
        quantity: UInt64Type
        user_to_unstake: NameType
        farmname: NameType
    }
    export interface unstaketoken {
        amount: AssetType
        user: NameType
        poolname: NameType
    }
    export interface unstknoncust {
        user: NameType
        farmname: NameType
        assets_to_unstake: UInt64Type[]
    }
    export interface updatefarm {
        farm_number: UInt64Type
    }
    export interface updatepool {
        pool_number: UInt64Type
    }
    export interface updtapefarm {
        user: NameType
        lower_bound: UInt64Type
        upper_bound: UInt64Type
    }
    export interface updtpfpfarm {
        user: NameType
        lower_bound: UInt64Type
        upper_bound: UInt64Type
    }
}
export interface ActionNameParams {
    addcolauth: ActionParams.addcolauth
    addignore: ActionParams.addignore
    addnctemp: ActionParams.addnctemp
    addnewcol: ActionParams.addnewcol
    addpoint: ActionParams.addpoint
    addskipfarm: ActionParams.addskipfarm
    addtempl: ActionParams.addtempl
    assertstake: ActionParams.assertstake
    banuser: ActionParams.banuser
    bulkaddtemps: ActionParams.bulkaddtemps
    checkowners: ActionParams.checkowners
    claimall: ActionParams.claimall
    claimallpool: ActionParams.claimallpool
    claimlptoken: ActionParams.claimlptoken
    claimpoolrwd: ActionParams.claimpoolrwd
    claimrewards: ActionParams.claimrewards
    createfarm: ActionParams.createfarm
    deletefarm: ActionParams.deletefarm
    editadbanner: ActionParams.editadbanner
    editcpupayer: ActionParams.editcpupayer
    editfarmcol: ActionParams.editfarmcol
    editfarmlogo: ActionParams.editfarmlogo
    emptyfarm: ActionParams.emptyfarm
    emptypool: ActionParams.emptypool
    excludetemps: ActionParams.excludetemps
    extendfarm: ActionParams.extendfarm
    extendpool: ActionParams.extendpool
    initbannerad: ActionParams.initbannerad
    initlembas: ActionParams.initlembas
    kickfrompool: ActionParams.kickfrompool
    kickmany: ActionParams.kickmany
    kickuser: ActionParams.kickuser
    leavefarm: ActionParams.leavefarm
    modifyfarm: ActionParams.modifyfarm
    newprofile: ActionParams.newprofile
    openfarm: ActionParams.openfarm
    removecol: ActionParams.removecol
    removenctemp: ActionParams.removenctemp
    removetempl: ActionParams.removetempl
    rmvcolauth: ActionParams.rmvcolauth
    rmvdynamict: ActionParams.rmvdynamict
    setdynamict: ActionParams.setdynamict
    setfarmlogo: ActionParams.setfarmlogo
    setfarmunloc: ActionParams.setfarmunloc
    setmindays: ActionParams.setmindays
    setpooldays: ActionParams.setpooldays
    setpoollogo: ActionParams.setpoollogo
    setpoolunloc: ActionParams.setpoolunloc
    stakenoncust: ActionParams.stakenoncust
    staketokens: ActionParams.staketokens
    tmpclosefarm: ActionParams.tmpclosefarm
    unbanuser: ActionParams.unbanuser
    unstakalltkn: ActionParams.unstakalltkn
    unstake: ActionParams.unstake
    unstakeall: ActionParams.unstakeall
    unstakeallnc: ActionParams.unstakeallnc
    unstakemany: ActionParams.unstakemany
    unstakemulti: ActionParams.unstakemulti
    unstaketoken: ActionParams.unstaketoken
    unstknoncust: ActionParams.unstknoncust
    updatefarm: ActionParams.updatefarm
    updatepool: ActionParams.updatepool
    updtapefarm: ActionParams.updtapefarm
    updtpfpfarm: ActionParams.updtpfpfarm
}
export type ActionNames = keyof ActionNameParams
export class Contract extends BaseContract {
    constructor(args: PartialBy<ContractArgs, 'abi' | 'account'>) {
        super({
            client: args.client,
            abi: abi,
            account: args.account || Name.from('waxdaofarmer'),
        })
    }
    action<T extends ActionNames>(
        name: T,
        data: ActionNameParams[T],
        options?: ActionOptions
    ): Action {
        return super.action(name, data, options)
    }
    table<T extends TableNames>(name: T, scope?: NameType): Table<RowType<T>> {
        return super.table(name, scope, TableMap[name])
    }
}
