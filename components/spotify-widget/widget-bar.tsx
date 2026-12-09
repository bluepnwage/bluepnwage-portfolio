import { SpotifyLogo } from "./spotify-logo";

export function WidgetBar() {
  return (
    <div className="mb-4 flex items-center gap-2">
      <SpotifyLogo />
      <p className="text-gray-300 font-medium text-sm">Current playing</p>
    </div>
  );
}