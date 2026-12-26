import { PostsApi, CommentsApi, PostDTO, CommentDTO } from "./Api";

const postsApi = new PostsApi();
const commentsApi = new CommentsApi();

/**
 * Получение первых 5 постов с нечётными id.
 */
export async function getOddPosts(): Promise<PostDTO[]> {
    const posts = await postsApi.getPosts();

    return posts
        .filter((post) => post.id % 2 !== 0)
        .slice(0, 5);
};

/**
 * Получение первых 5 комментариев с чётными id.
 */
export async function getEvenComments(): Promise<CommentDTO[]> {
    const comments = await commentsApi.getComments();

    return comments
        .filter((comment) => comment.id % 2 === 0)
        .slice(0, 5);
}