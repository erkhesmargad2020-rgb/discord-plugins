// AutoReact.plugin.js
module.exports = {
    name: "AutoReact",
    author: "YourName",
    version: "1.0.0",
    description: "Automatically reacts to your own messages with ☠️ and 💀",

    start() {
        const { getModule } = BdApi; // Bunny/Revenge usually support BdApi-like APIs
        this.MessageStore = getModule(m => m.getMessages);
        this.ReactionUtils = getModule(m => m.addReaction);

        this.listener = (e) => {
            try {
                const { message } = e;
                // Only react to your own messages
                if (message.author.id === BdApi.findModuleByProps("getCurrentUser").getCurrentUser().id) {
                    this.ReactionUtils.addReaction(message.channel_id, message.id, "☠️");
                    this.ReactionUtils.addReaction(message.channel_id, message.id, "💀");
                }
            } catch (err) {
                console.error("[AutoReact] Error:", err);
            }
        };

        BdApi.Patcher.before("AutoReact", this.MessageStore, "receiveMessage", (t, args) => {
            this.listener({ message: args[1] });
        });
    },

    stop() {
        BdApi.Patcher.unpatchAll("AutoReact");
    }
};
