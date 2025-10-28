import * as authSchema from "./auth-schema";
import * as blogSchema from "./blog-schema";

export const schema = {
    ...authSchema,
    ...blogSchema,
}