/**
 * Вспомогательный интерфейс для объекта "пост"
 */
export interface PostDTO {
    userId: number;
    id: number;
    title: string;
    body: string;
}

/**
 * Вспомогательный интерфейс для объекта "комментарий"
 */
export interface CommentDTO {
    postId: number;
    id: number;
    name: string;
    email: string;
    body: string;
}

/**
 * Вспомогательный интерфейс для объекта "пользователь"
 */
export interface UserDTO {
    id: number;
    name: string;
    username: string;
    email: string;
    address: {
        street: string;
        suite: string;
        city: string;
        zipcode: string;
        geo: {
            lat: string;
            lng: string;
        };
    };
    phone: string;
    website: string;
    company: {
        name: string;
        catchPhrase: string;
        bs: string;
    };
}

/**
 * Класс для работы с API, который необходимо немного доработать
 */
export class Api {
    basePath = '';

    constructor() {
        this.basePath = 'https://jsonplaceholder.typicode.com/';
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
                'Content-type': 'application/json; charset=UTF-8',
            };
        }

        const response = await fetch(`${this.basePath}${url}`, fetchParams);

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        return response.json();
    }

    getPosts(): Promise<PostDTO[]> {
        return this.baseFetch<PostDTO[]>('posts');
    }

    getPostById(postId: number): Promise<PostDTO> {
        return this.baseFetch<PostDTO>(`posts/${postId}`);
    }

    createPost(post: PostDTO): Promise<{ id: number }> {
        return this.baseFetch<{ id: number }>(
            'posts',
            'POST',
            post as unknown as Record<string, unknown>
        );
    }

    getComments(): Promise<CommentDTO[]> {
        return this.baseFetch<CommentDTO[]>('comments');
    }

    getCommentById(commentId: number): Promise<CommentDTO> {
        return this.baseFetch<CommentDTO>(`comments/${commentId}`);
    }

    getUsers(): Promise<UserDTO[]> {
        return this.baseFetch<UserDTO[]>('users');
    }
}
    getUsers(): Promise<UserDTO[]> {
        // Здесь необходимо дописать метод для получения всех пользователей
    };
};
