//Contiene el estado de la app
//almacen de datos
//acceso desde cualquier lado de la app
import { createStore } from "redux";
import libraryReducer from "./libraryReducer";

const store = createStore(libraryReducer);

export default store;
