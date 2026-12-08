import { Platform, Plugin } from "obsidian";

const BODY_CLASS = "adwaita-window-buttons-enabled";

export default class AdwaitaWindowButtonsPlugin extends Plugin {
    onload(): void {
        // Apply the styling only in the Linux desktop application.
        if (!Platform.isDesktopApp || !Platform.isLinux) {
            return;
        }

        document.body.classList.add(BODY_CLASS);

        // Remove the class automatically when the plugin is disabled.
        this.register(() => {
            document.body.classList.remove(BODY_CLASS);
        });
    }
}
