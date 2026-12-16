import { Api, CommentDTO, PostDTO } from "./Api.js";

const api = new Api();

export async function getOddPosts(): Promise<PostDTO[]> {
    const posts = await api.getPosts();

    return posts.filter(post => post.id % 2 !== 0).slice(0, 5);
};

export async function getEvenComments(): Promise<CommentDTO[]> {
    const comments = await api.getComments();

    return comments.filter(comment => comment.id % 2 === 0).slice(0, 5);
}

export type PostWithUserName = Omit<PostDTO, "userId"> & { username: string };


//доп. задание
export async function getPostsWithUserName(): Promise<PostWithUserName[]> {
    const posts = await api.getPosts();

    const userIds = [...new Set(posts.map((post) => post.userId))];
    const users = await Promise.all(userIds.map((id) => api.getUserByUserId(id)));
    const usernames = new Map(users.map((user) => [user.id, user.username]));

    return posts.map(({ userId, ...post }) => ({
        username: usernames.get(userId)!,
        ...post,
    }));
}
