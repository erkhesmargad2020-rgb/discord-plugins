/**
 * @name AutoReact
 * @author erkhes
 * @version 1.0.0
 * @description Automatically reacts to your own messages with ☠️ and 💀
 */

module.exports = {
    name: "AutoReact",
    author: "erkhes",
    version: "1.0.0",
    description: "Automatically reacts to your own messages with ☠️ and 💀",

    start() {
        const { getModule } = BdApi;

        // Fetch message and reaction modules
        this.MessageStore = getModule(m => m.getMessages);
        this.ReactionUtils = getModule(m => m.addReaction);

        // Listener for new messages
        this.listener = (e) => {
            try {
                const { message } = e;
                const currentUser = BdApi.findModuleByProps("getCurrentUser").getCurrentUser();

                // Only react to your own messages
                if (message.author.id === currentUser.id) {
                    this.ReactionUtils.addReaction(message.channel_id, message.id, "☠️");
                    this.ReactionUtils.addReaction(message.channel_id, message.id, "💀");
                }
            } catch (err) {
                console.error("[AutoReact] Error:", err);
            }
        };

        // Patch message receiving
        BdApi.Patcher.before("AutoReact", this.MessageStore, "receiveMessage", (t, args) => {
            this.listener({ message: args[1] });
        });
    },

    stop() {
        BdApi.Patcher.unpatchAll("AutoReact");
    }
};
