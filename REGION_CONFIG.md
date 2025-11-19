# Region Configuration - ap-southeast-1 (Singapore)

This project is configured to deploy to the **ap-southeast-1** region (Singapore).

## Quick Verification

### 1. Check sst.config.ts

```bash
grep "region" sst.config.ts
```

Expected output:
```
region: "ap-southeast-1", // Singapore region
```

### 2. Verify Your AWS Profile Region

```bash
aws configure get region --profile sst
```

Expected output:
```
ap-southeast-1
```

If it shows a different region or nothing, update it:

```bash
aws configure set region ap-southeast-1 --profile sst
```

### 3. Test Deployment

```bash
pnpm run dev
```

Look for this line in the output:
```
➜  Region:  ap-southeast-1
```

And your API URL should contain `ap-southeast-1`:
```
Api: https://xxx.execute-api.ap-southeast-1.amazonaws.com
```

## Region Details

| Property | Value |
|----------|-------|
| **Region Code** | `ap-southeast-1` |
| **Region Name** | Asia Pacific (Singapore) |
| **Location** | Singapore |
| **Availability Zones** | 3 |
| **Edge Locations** | Multiple |

## Why ap-southeast-1?

- ✅ **Low Latency**: Optimal for Southeast Asia users
- ✅ **Data Residency**: Data stays in Singapore
- ✅ **Compliance**: Meets regional data requirements
- ✅ **Full Services**: All AWS services available
- ✅ **Reliability**: Multiple availability zones

## If You Need to Change the Region

### Option 1: Edit sst.config.ts

```typescript
providers: {
  aws: {
    profile: "sst",
    region: "your-preferred-region", // e.g., "us-west-2", "eu-west-1"
  },
},
```

### Option 2: Update AWS Profile Default Region

```bash
aws configure set region your-preferred-region --profile sst
```

Then update `sst.config.ts` to match.

## Common AWS Regions

| Region Code | Region Name | Location |
|-------------|-------------|----------|
| `ap-southeast-1` | Asia Pacific (Singapore) | Singapore |
| `ap-southeast-2` | Asia Pacific (Sydney) | Australia |
| `ap-northeast-1` | Asia Pacific (Tokyo) | Japan |
| `us-east-1` | US East (N. Virginia) | USA |
| `us-west-2` | US West (Oregon) | USA |
| `eu-west-1` | Europe (Ireland) | Ireland |
| `eu-central-1` | Europe (Frankfurt) | Germany |

## Verify After Deployment

### Check Created Resources

```bash
# List API Gateway APIs in ap-southeast-1
aws apigatewayv2 get-apis --region ap-southeast-1 --profile sst

# List Lambda functions in ap-southeast-1
aws lambda list-functions --region ap-southeast-1 --profile sst
```

### Test the API

```bash
# Your API will be at:
curl https://[api-id].execute-api.ap-southeast-1.amazonaws.com/hello
```

## Troubleshooting

### Error: "Region not enabled"

Some regions require manual enablement:

1. Go to AWS Console → Account → AWS Regions
2. Enable the region you want to use
3. Wait a few minutes for propagation
4. Try deployment again

### Error: "Invalid region"

Check for typos:
- ✅ Correct: `ap-southeast-1`
- ❌ Wrong: `ap-southeast1` (missing hyphen)
- ❌ Wrong: `southeast-1` (missing ap-)
- ❌ Wrong: `singapore` (use region code, not name)

### Resources Created in Wrong Region

If resources are created in the wrong region:

1. Remove existing deployment:
   ```bash
   pnpm run remove
   ```

2. Update `sst.config.ts` with correct region

3. Update AWS profile:
   ```bash
   aws configure set region ap-southeast-1 --profile sst
   ```

4. Deploy again:
   ```bash
   pnpm run dev
   ```

## Best Practices

1. **Consistency**: Use the same region in:
   - `sst.config.ts`
   - AWS CLI profile (`~/.aws/config`)
   - All deployment commands

2. **Cost Optimization**: Some regions have different pricing
   - Check AWS pricing calculator for region-specific costs

3. **Latency**: Choose region closest to your users
   - Use CloudFront for global distribution if needed

4. **Compliance**: Check data residency requirements
   - Some industries require data to stay in specific regions

## Summary

✅ **Current Configuration**: ap-southeast-1 (Singapore)
✅ **AWS Profile**: sst
✅ **All documentation updated**: README.md, SETUP.md, QUICKSTART.md, PROFILE_SETUP.md

You're ready to deploy! Run `pnpm run dev` to start.

