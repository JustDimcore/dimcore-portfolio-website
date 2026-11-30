import { projects } from './projects';

/** A channel on the TV: a project video and what to call it in the caption. */
export interface TvChannel {
  /** None for a project under NDA: the channel shows snow and the page's `emptyLabel`. */
  video?: string;
  /** A screenshot to show instead of a video, for a project that has no trailer yet. */
  still?: string;
  /** Under NDA: the caption says so. Without a video and not under NDA it says "TO BE ANNOUNCED". */
  nda?: boolean;
  title: string;
  /** Where to watch the full trailer. */
  link?: string;
}

const toChannel = ({ video, title, link, gallery, nda }: (typeof projects)[number]): TvChannel => ({
  video,
  title,
  link,
  nda,
  still: video ? undefined : gallery?.shots[0]?.thumb,
});

/** The home page TV: only projects there is something to show from. */
export const channels: TvChannel[] = projects.filter((p) => p.video).map(toChannel);

/** The Projects page TV: every project, the ones under NDA as static. */
export const projectChannels: TvChannel[] = projects.map(toChannel);
