import { Api, CommentDTO, PostDTO } from "./Api";

const api = new Api();

/**
 * Получение первых 5 постов с нечётными ID
 */
export async function getOddPosts(): Promise<PostDTO[]> {
    const posts = await api.getPosts();

    return posts
        .filter(post => post.id % 2 !== 0)
        .slice(0, 5);
}

/**
 * Получение первых 5 комментариев с чётными ID
 */
export async function getEvenComments(): Promise<CommentDTO[]> {
    const comments = await api.getComments();

    return comments
        .filter(comment => comment.id % 2 === 0)
        .slice(0, 5);
}
