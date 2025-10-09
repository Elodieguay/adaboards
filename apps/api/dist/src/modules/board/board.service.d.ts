import { EntityManager } from '@mikro-orm/sqlite';
export declare class BoardService {
    private readonly em;
    constructor(em: EntityManager);
    listByOwner(ownerId: string): Promise<{
        id: string;
        title: string;
        createdAt: string;
        ownerId: string;
    }[]>;
    create(ownerId: string, title: string): Promise<{
        id: string;
        title: string;
        createdAt: string;
        ownerId: string;
    }>;
}
