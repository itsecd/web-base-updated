export class Api {
    basePath = "";

    constructor() {
        this.basePath = "https://jsonplaceholder.typicode.com/";
    }

    async baseFetch<T>(
        url: string,
        method: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE' = 'GET',
        body?: Record<string, unknown>
    ): Promise<T> {

        let fetchParams: RequestInit = { method };

        if (body) {
            fetchParams.body = JSON.stringify(body);
            fetchParams.headers = {
                "Content-Type": "application/json"
            };
        }

        const response = await fetch(this.basePath + url, fetchParams);

        if (!response.ok) {
            throw response.statusText;
        }

        return await response.json();
    }

    getPosts(): Promise<PostDTO[]> {
        return this.baseFetch<PostDTO[]>("posts");
    }

    getPostByPostId(postId: number): Promise<PostDTO> {
        return this.baseFetch<PostDTO>("posts/" + postId);
    }

    createPost(post: PostDTO): Promise<{id: number}> {
        return this.baseFetch<{id: number}>("posts", "POST", {...post});
    }

    getComments(): Promise<CommentDTO[]> {
        return this.baseFetch<CommentDTO[]>("comments");
    }

    getCommentByCommentId(commentId: number): Promise<CommentDTO> {
        return this.baseFetch<CommentDTO>("comments/" + commentId);
    }

    getUsers(): Promise<UserDTO[]> {
        return this.baseFetch<UserDTO[]>("users");
    }
};
