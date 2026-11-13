import { Api, CommentDTO, PostDTO } from "./Api";

const api = new Api();

/**
 * Получает все посты и возвращает первые 5 постов с нечетным id.
 */
export async function getOddPosts(): Promise<PostDTO[]> {
    const posts = await api.getPosts();
    return posts.filter(post => post.id % 2 !== 0).slice(0, 5);
}

/**
 * Получает все комментарии и возвращает первые 5 комментариев с четным id.
 */
export async function getEvenComments(): Promise<CommentDTO[]> {
    const comments = await api.getComments();
    return comments.filter(comment => comment.id % 2 === 0).slice(0, 5);
}
