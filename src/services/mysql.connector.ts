import pkg from 'mysql';
const { createPool, Pool } = pkg;
let pool: Pool | null = null;

export const initializeMySqlConnector = async () => {
  try {
    
    pool = createPool({
      connectionLimit: process.env.MY_SQL_CONNECTION_LIMIT,
      port: process.env.MY_SQL_DB_PORT,
      host: process.env.MY_SQL_DB_HOST,
      user: process.env.MY_SQL_DB_USER,
      password: process.env.MY_SQL_DB_PASSWORD,
      database: process.env.MY_SQL_DB_DATABASE,
    });

    console.debug('MySql Adapter Pool generated sucessfully');
    console.log('process.env.DB_DATABASE', process.env.MY_SQL_DB_DATABASE);

    // Wait until we can actually connect once
    await new Promise<void>((resolve, reject) => {
      pool.getConnection((err, connection) => {
        if (err) return reject(err);
        connection.release();
        resolve();
      });
    });

   return pool;
  }catch(error){
    console.error('[mysql.connector][initiallyMySqlConnector][Error]: ', error);

    throw new Error('failed to initialized pool');   
  }
}

export const execute = async <T>(query: string, params: string[] | Object): Promise<T> => {
  try{
    if(!pool){
      await initializeMySqlConnector();
    }

    return new Promise<T>((resolve, reject) => {
      pool!.query(query, params, (error, results) => {
        if (error) return reject(error);
        else return resolve(results);
      });
    });
  } catch (error) {
    console.error('[mysql.connector][execute][Error]: ', error);
    throw new Error('failed to execute MySQL query');
  }
}
