import { Clipboard, getPreferenceValues, LaunchProps, showHUD } from "@raycast/api";
import { generatePassword } from "superpwd";

export default async function GeneratePassword(props: LaunchProps<{ arguments: Arguments.GeneratePassword }>) {
  const preferences = getPreferenceValues<Preferences>();
  const password = await generatePassword(preferences.masterPassword, props.arguments.key, 1);
  await Clipboard.copy(password, { concealed: true });
  await showHUD("Password copied to clipboard!");
}
