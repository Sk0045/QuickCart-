import { Inngest } from "inngest"

export const inngest = new Inngest({ id: "quickcart-next" });

export const syncUserCeration = inngest.CreateFunction(
    {
        id:sync-user-from-clerk
    },
    {
        event:'clerk/user.created'
    }
)