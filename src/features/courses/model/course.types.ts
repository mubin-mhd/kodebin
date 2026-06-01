export type CourseAuthor = {
	avatarUrl: string | null;
	name: string;
};

export type CourseCategory = {
	name: string;
	slug: string;
};

export type Course = {
	author: CourseAuthor;
	category: CourseCategory;
	createdAt: string;
	description: string;
	id: string;
	isPro: boolean;
	price: number | null;
	slug: string;
	thumbnailUrl: string;
	title: string;
};
