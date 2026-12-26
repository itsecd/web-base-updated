/**
 * Вспомогательный интерфейс для объекта "пост"
 */
export interface PostDTO {
    userId: number
    id: number
    title: string
    body: string
};

/**
 * Вспомогательный интерфейс для объекта "комментарий"
 */
export interface CommentDTO {
    postId: number
    id: number
    name: string
    email: string
    body: string
};

/**
 * Вспомогательный интерфейс для объекта "пользователь"
 */
export interface UserDTO {
    id: number
    name: string
    username: string
    email: string
    address: {
        street: string
        suite: string
        city: string
        zipcode: string
        geo: {
            lat: string
            lng: string
        }
    }
    phone: string
    website: string
    company: {
        name: string
        catchPhrase: string
        bs: string
    }
};

/**
 * Базовый класс для работы с API.
 */
export class Api {
    basePath = "";

    constructor() {
        this.basePath = "https://jsonplaceholder.typicode.com/";
    }

    async baseFetch<T>(
        url: string,
        method: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE' = 'GET',
        body?: object
    ): Promise<T> {
        const fetchParams: RequestInit = { method };

        if (body !== undefined) {
            fetchParams.headers = {
                'Content-Type': 'application/json; charset=UTF-8'
            };
            fetchParams.body = JSON.stringify(body);
        }

        const response = await fetch(`${this.basePath}${url}`, fetchParams);

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status} ${response.statusText}`);
        }

        return response.json() as Promise<T>;
    }
}

/**
 * Класс для работы с постами.
 */
export class PostsApi extends Api {
    constructor() {
        super();
        this.basePath += "posts";
    }

    getPosts(): Promise<PostDTO[]> {
        return this.baseFetch<PostDTO[]>('/');
    }

    getPostByPostId(postId: number): Promise<PostDTO> {
        return this.baseFetch<PostDTO>(`/${postId}`);
    }

    createPost(post: PostDTO): Promise<{ id: number }> {
        return this.baseFetch<{ id: number }>('/', 'POST', post);
    }
}

/**
 * Класс для работы с комментариями.
 */
export class CommentsApi extends Api {
    constructor() {
        super();
        this.basePath += "comments";
    }

    getComments(): Promise<CommentDTO[]> {
        return this.baseFetch<CommentDTO[]>('/');
    }

    getCommentByCommentId(commentId: number): Promise<CommentDTO> {
        return this.baseFetch<CommentDTO>(`/${commentId}`);
    }

    createComment(comment: CommentDTO): Promise<{ id: number }> {
        return this.baseFetch<{ id: number }>('/', 'POST', comment);
    }
}

/**
 * Класс для работы с пользователями.
 */
export class UsersApi extends Api {
    constructor() {
        super();
        this.basePath += "users";
    }

    getUsers(): Promise<UserDTO[]> {
        return this.baseFetch<UserDTO[]>('/');
    }

    getUserById(userId: number): Promise<UserDTO> {
        return this.baseFetch<UserDTO>(`/${userId}`);
    }

    createUser(user: UserDTO): Promise<{ id: number }> {
        return this.baseFetch<{ id: number }>('/', 'POST', user);
    }
}