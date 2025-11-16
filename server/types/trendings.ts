import z from "zod";
import { getTargetDate } from '@shared/utils/time' // 👈 どこからでもこれでOK！


// trendingのqueryParameterのvalidation
export const querySchema = z.object({
  // YYYY-MM-DDを強制
  // validationに引っかかる場合は、default値として7日前を指定
  targetDate: z.string().date().catch(getTargetDate(7))
})

