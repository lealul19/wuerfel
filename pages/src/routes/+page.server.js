import { createConnection } from '$lib/db/mysql.js';

export async function load({url}) {

    const page = parseInt(url.searchParams.get('page') || '1');
     const offset = (page - 1) * 10;
     
    
    const connection = await createConnection();

    const [books] = await connection.execute('SELECT * from books ORDER BY title ASC LIMIT 10 OFFSET ?', [String(offset)]);
    const [count] = await connection.execute('SELECT COUNT(*) as total FROM books ');
    const total = count[0].total;

    //console.log(books);

    return{
        books,
        totalPages: Math.ceil (total / 10),
        currentPage: page,
        hasNext: page < Math.ceil (total / 10),
        hasPrevious: page > 1
    }
    
}

