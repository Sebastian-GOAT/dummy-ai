import type { DeepWritable } from 'ts-essentials';

type PrimitiveString = 'string' | 'number' | 'boolean';

export interface Schema {
    [key: string]: PrimitiveString | PrimitiveString[] | Schema | Schema[];
}

type SchemaToType<S> = S extends 'string'
    ? string
    : S extends 'number'
    ? number
    : S extends 'boolean'
    ? boolean
    : S extends PrimitiveString[]
    ? SchemaToType<S[number]>[]
    : S extends Array<infer U>
    ? SchemaToType<U>[]
    : { [K in keyof S]: SchemaToType<S[K]> };

export async function getDummyData<T extends Schema>(schema: T): Promise<DeepWritable<SchemaToType<T>>> {

    const res = await fetch('/api', {
        method: 'POST',
        body: JSON.stringify(schema)
    });

    if (!res.ok)
        throw new Error(`${res.status} Couldn't get the dummy data: ${res.statusText}`);

    const data = await res.json();

    return data;
}

/*
const test = {
    uid: 'string',
    username: 'string',
    age: 'number',
    contact: {
        email: 'string',
        phone: 'number'
    }
} as const;
*/