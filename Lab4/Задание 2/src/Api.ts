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
 * Класс для работы с АПИ, который необходимо немного доработать
 */
export class Api {
    basePath = "";

    constructor() {
        this.basePath = "https://jsonplaceholder.typicode.com/";
    }

    /**
     * 
     * Базовый и минимально достаточный метод для выполнения запросов к Api 
     * 
     * @example Пример использования:
     * ```typescript
     * methodForGetSomeVeryImportantData() {
     *      return this.baseFetch('endpointForVeryImportantData');
     * }
     * ```
     * 
     * @param url Путь, по которому выполняется запрос, он должен быть относительным к this.basePath
     * @param method Метод запроса, по умлочанию `GET`
     * @param body (Опционально) Тело запроса в виде объекта
     * @returns Данные типа `T`, чтобы быть уверенным в том какие данные должны прийти необходимо использовать следующим образом: `this.baseFetch<PostDTO[]>` - данная конструкция означает, что метод `baseFetch` вернёт массив объектов с типом PostDTO
     * @throws Текст ошибки
     */
    async baseFetch<T> (
        url: string,
        method: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE' = 'GET',
        body?: Record<string, unknown>
    ): Promise<T> {

    const fetchParams: RequestInit = { method };

            if (body) {
                fetchParams.headers = {
                    'Content-Type': 'application/json; charset=UTF-8',
                };
                fetchParams.body = JSON.stringify(body);
            }

            const normalizedUrl = url.replace(/^\/+/, '');
            const fullUrl = new URL(normalizedUrl, this.basePath).toString();

            const response = await fetch(fullUrl, fetchParams);

            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }

            return (await response.json()) as T;
        

            /**
             * Здесь необходимо дописать логику базового метода для выполнения запросов
             */
        } 

    getPosts(): Promise<PostDTO[]> {
       return this.baseFetch<PostDTO[]>('posts');
    };

    getPostByPostId(postId: number): Promise<PostDTO> {
        return this.baseFetch<PostDTO>(`posts/${postId}`);
    };

    createPost(post: PostDTO): Promise<{id: number}> {
        return this.baseFetch<{ id: number }>('posts', 'POST', {
            userId: post.userId,
            title: post.title,
            body: post.body,
    }); }

    getComments(): Promise<CommentDTO[]> {
      return this.baseFetch<CommentDTO[]>('comments');
    };
    
    getCommentByCommentId(commentId:number): Promise<CommentDTO> {
        return this.baseFetch<CommentDTO>(`comments/${commentId}`);
    };

    getUsers(): Promise<UserDTO[]> {
        return this.baseFetch<UserDTO[]>('users');
    };
}