import { apiClient } from "@lib/apiClient";

/** Section content contracts — mirror kodebin_service deep-dive.types.ts. */

export interface WatchContent {
    platform: "youtube" | "tiktok";
    videoUrl: string;
    startSeconds?: number;
    caption?: string;
}

export interface ContentBody {
    keyPoints?: string[];
}

export interface KeyLessonsContent {
    points: string[];
    summary?: string;
}

/** A single BlockNote block, as emitted by `editor.document`. Kept loose. */
export type BlockNoteBlock = Record<string, unknown>;

export type DeepDiveSectionType = "WATCH" | "CONTENT" | "KEY_LESSONS";

/** Discriminated union linking each section type to its content shape. */
export type DeepDiveSection =
    | DeepDiveSectionBase & { type: "WATCH"; content: WatchContent }
    | DeepDiveSectionBase & { type: "CONTENT"; content: ContentBody }
    | DeepDiveSectionBase & { type: "KEY_LESSONS"; content: KeyLessonsContent };

interface DeepDiveSectionBase {
    id: string;
    title: string | null;
    position: number;
    /** Server-rendered HTML for rich sections (BlockNote). */
    contentHtml?: string | null;
    /** Raw BlockNote blocks, used to re-hydrate the editor when editing. */
    contentJson?: BlockNoteBlock[] | null;
}

export interface DeepDiveSeries {
    slug: string;
    title: string;
    description: string | null;
    imageUrl: string | null;
}

export interface DeepDiveEpisodeSummary {
    slug: string;
    title: string;
    episodeNumber: number;
    description: string | null;
    videoUrl: string | null;
}

export interface DeepDiveEpisode extends DeepDiveEpisodeSummary {
    status: string;
    sections: DeepDiveSection[];
}

interface SeriesResponse {
    status: string;
    deepDive: DeepDiveSeries;
}

interface EpisodesResponse {
    status: string;
    episodes: DeepDiveEpisodeSummary[];
}

interface EpisodeResponse {
    status: string;
    episode: DeepDiveEpisode;
}

/** GET /api/v1/deep-dives/:slug — public series metadata. */
export async function fetchSeries(seriesSlug: string): Promise<DeepDiveSeries> {
    const data: SeriesResponse = await apiClient.get(
        `/api/v1/deep-dives/${encodeURIComponent(seriesSlug)}`,
        { auth: false },
    );
    return data.deepDive;
}

/** GET /api/v1/deep-dives/:slug/episodes — published episodes for a series. */
export async function fetchEpisodes(seriesSlug: string): Promise<DeepDiveEpisodeSummary[]> {
    const data: EpisodesResponse = await apiClient.get(
        `/api/v1/deep-dives/${encodeURIComponent(seriesSlug)}/episodes`,
        { auth: false },
    );
    return data.episodes;
}

/** GET /deep-dive/episodes/:slug — a single episode with its ordered sections. */
export async function fetchEpisode(episodeSlug: string): Promise<DeepDiveEpisode> {
    const data: EpisodeResponse = await apiClient.get(
        `/deep-dive/episodes/${encodeURIComponent(episodeSlug)}`,
        { auth: false },
    );
    return data.episode;
}

/** A single editable section, as returned by the admin section endpoints. */
export interface AdminSection {
    id: string;
    type: DeepDiveSectionType;
    title: string | null;
    position: number;
    content: unknown;
    contentJson?: BlockNoteBlock[] | null;
    contentHtml?: string | null;
}

interface AdminSectionResponse {
    status: string;
    section: AdminSection;
}

/** GET /deep-dive/sections/:id — load a section for editing (auth required). */
export async function fetchSection(sectionId: string): Promise<AdminSection> {
    const data: AdminSectionResponse = await apiClient.get(
        `/deep-dive/sections/${encodeURIComponent(sectionId)}`,
    );
    return data.section;
}

export interface UpdateSectionInput {
    title?: string | null;
    position?: number;
    blocksJson?: BlockNoteBlock[] | null;
}

/** PUT /deep-dive/sections/:id — save BlockNote blocks; server re-renders HTML. */
export async function updateSection(
    sectionId: string,
    input: UpdateSectionInput,
): Promise<AdminSection> {
    const data: AdminSectionResponse = await apiClient.put(
        `/deep-dive/sections/${encodeURIComponent(sectionId)}`,
        input,
    );
    return data.section;
}

/** A series row in the public directory. */
export interface DeepDiveListItem {
    slug: string;
    title: string;
    description: string | null;
    imageUrl: string | null;
    /** Number of published episodes in this series. */
    episodesCount: number;
}

interface DeepDivesResponse {
    status: string;
    deepDives: DeepDiveListItem[];
}

/** GET /api/v1/deep-dives — public list of all series. */
export async function fetchDeepDives(): Promise<DeepDiveListItem[]> {
    const data: DeepDivesResponse = await apiClient.get(`/api/v1/deep-dives`, {
        auth: false,
    });
    return data.deepDives;
}

export interface AdminSeriesListItem {
    id: string;
    slug: string;
    title: string;
    description: string | null;
    imageUrl: string | null;
    /** Number of episodes (any status) in this series. */
    episodesCount: number;
}

interface AdminSeriesListResponse {
    status: string;
    series: AdminSeriesListItem[];
}

/** GET /deep-dive/series — every series (admin). */
export async function fetchAdminSeriesList(): Promise<AdminSeriesListItem[]> {
    const data: AdminSeriesListResponse = await apiClient.get(`/deep-dive/series`);
    return data.series;
}

export interface CreateSeriesInput {
    slug: string;
    title: string;
    description?: string | null;
    imageUrl?: string | null;
}

interface SeriesRecordResponse {
    status: string;
    message: string;
    series: { id: string; slug: string; title: string; description: string | null; imageUrl: string | null };
}

export async function createSeries(
    input: CreateSeriesInput,
): Promise<SeriesRecordResponse["series"]> {
    const data: SeriesRecordResponse = await apiClient.post(`/deep-dive/series`, input);
    return data.series;
}

export interface UpdateSeriesInput {
    title?: string;
    description?: string | null;
    imageUrl?: string | null;
}

export async function updateSeries(
    slug: string,
    input: UpdateSeriesInput,
): Promise<SeriesRecordResponse["series"]> {
    const data: SeriesRecordResponse = await apiClient.put(
        `/deep-dive/series/${encodeURIComponent(slug)}`,
        input,
    );
    return data.series;
}

export async function deleteSeries(slug: string): Promise<void> {
    await apiClient.delete(`/deep-dive/series/${encodeURIComponent(slug)}`);
}

export interface AdminEpisodeListItem {
    slug: string;
    title: string;
    episodeNumber: number;
    status: string;
}

export interface AdminSeriesDetail extends AdminSeriesListItem {
    episodes: AdminEpisodeListItem[];
}

interface AdminSeriesResponse {
    status: string;
    series: AdminSeriesDetail;
}

/** GET /deep-dive/series/:slug — a series with its episodes (admin). */
export async function fetchAdminSeries(slug: string): Promise<AdminSeriesDetail> {
    const data: AdminSeriesResponse = await apiClient.get(
        `/deep-dive/series/${encodeURIComponent(slug)}`,
    );
    return data.series;
}

export interface CreateEpisodeInput {
    slug: string;
    title: string;
    episodeNumber: number;
    description?: string | null;
    videoUrl?: string | null;
    status?: string;
}

interface AdminEpisodeRecordResponse {
    status: string;
    message: string;
    episode: AdminEpisodeListItem;
}

export async function createEpisode(
    seriesSlug: string,
    input: CreateEpisodeInput,
): Promise<AdminEpisodeListItem> {
    const data: AdminEpisodeRecordResponse = await apiClient.post(
        `/deep-dive/series/${encodeURIComponent(seriesSlug)}/episodes`,
        input,
    );
    return data.episode;
}

export interface UpdateEpisodeInput {
    title?: string;
    episodeNumber?: number;
    description?: string | null;
    videoUrl?: string | null;
    status?: string;
}

export async function updateEpisode(
    episodeSlug: string,
    input: UpdateEpisodeInput,
): Promise<AdminEpisodeListItem> {
    const data: AdminEpisodeRecordResponse = await apiClient.put(
        `/deep-dive/episodes/${encodeURIComponent(episodeSlug)}`,
        input,
    );
    return data.episode;
}

export async function deleteEpisode(episodeSlug: string): Promise<void> {
    await apiClient.delete(`/deep-dive/episodes/${encodeURIComponent(episodeSlug)}`);
}

export interface CreateSectionInput {
    type: DeepDiveSectionType;
    title?: string | null;
    position: number;
    content: unknown;
    blocksJson?: BlockNoteBlock[] | null;
}

export async function createSection(
    episodeSlug: string,
    input: CreateSectionInput,
): Promise<AdminSection> {
    const data: AdminSectionResponse = await apiClient.post(
        `/deep-dive/episodes/${encodeURIComponent(episodeSlug)}/sections`,
        input,
    );
    return data.section;
}

export async function deleteSection(sectionId: string): Promise<void> {
    await apiClient.delete(`/deep-dive/sections/${encodeURIComponent(sectionId)}`);
}
