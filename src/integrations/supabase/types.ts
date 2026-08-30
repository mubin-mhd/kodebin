export type Json =
	| string
	| number
	| boolean
	| null
	| { [key: string]: Json | undefined }
	| Json[];

export type Database = {
	public: {
		Functions: {
			[_ in never]: never;
		};
		Tables: {
			playlists: {
				Insert: {
					created_at?: string;
					id?: string;
					thumbnail_url?: string | null;
					title: string;
					video_count?: number;
					youtube_playlist_id: string;
				};
				Row: {
					created_at: string;
					id: string;
					thumbnail_url: string | null;
					title: string;
					video_count: number;
					youtube_playlist_id: string;
				};
				Update: {
					created_at?: string;
					id?: string;
					thumbnail_url?: string | null;
					title?: string;
					video_count?: number;
					youtube_playlist_id?: string;
				};
			};
			videos: {
				Insert: {
					created_at?: string;
					id?: string;
					is_short?: boolean;
					playlist_id: string;
					published_at?: string | null;
					thumbnail_url?: string | null;
					title: string;
					youtube_video_id: string;
				};
				Row: {
					created_at: string;
					id: string;
					is_short: boolean;
					playlist_id: string;
					published_at: string | null;
					thumbnail_url: string | null;
					title: string;
					youtube_video_id: string;
				};
				Update: {
					created_at?: string;
					id?: string;
					is_short?: boolean;
					playlist_id?: string;
					published_at?: string | null;
					thumbnail_url?: string | null;
					title?: string;
					youtube_video_id?: string;
				};
			};
		};
		Views: {
			[_ in never]: never;
		};
	};
};
