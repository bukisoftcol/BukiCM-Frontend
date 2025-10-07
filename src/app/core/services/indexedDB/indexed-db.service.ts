import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class IndexedDBService {

  private db: IDBDatabase; 

  constructor() { }

  public openDatabase(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open('miBaseDeDatos', 1); // Abre la base de datos 'miBaseDeDatos' con la versión 1

      request.onupgradeneeded = (event : any) => {
        this.db = request.result;
        if (!this.db.objectStoreNames.contains('miObjetoStore')) {
          this.db.createObjectStore('miObjetoStore', { keyPath: 'id', autoIncrement: true }); // Crea un almacén de objetos llamado 'miObjetoStore'
        }
      };

      request.onerror = (event : any) => {
        console.error('Error al abrir la base de datos:', event.target?.error);
        reject(event.target.error);
      };

      request.onsuccess = (event : any) => {
        this.db = request.result;
        resolve(this.db);
      };
    });
  }

  public getDatabase(): IDBDatabase {
    return this.db;
  }
}
