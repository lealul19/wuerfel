
import {json} from '@sveltejs/kit';
import {createConnection} from '$lib/db/mysql.js';

export async function GET({url}) {

    const last = url.searchParams.get('last');

    const pageSize = 10;
     const connection = await createConnection();
 
     let sql = '';
     let params = [];
     if (last) {
         sql = 'SELECT * FROM books ORDER BY id ASC LIMIT ? OFFSET ?' ;
         params = [String(pageSize), String(last)];   
     }else {
         sql = 'SELECT * FROM books ORDER BY id ASC LIMIT ?' ;
         params = [String(pageSize)];   
     }
        let [books] = await connection.execute(sql, params);

    return json({
        books,
        lastCursor: Number(last) + pageSize
});
    
}