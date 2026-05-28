import { defineStore } from "pinia";
import datosCrudos from '@/assets/libros.json'

export const usarDatosAlmacen = defineStore(
    'librosStore',{
        state: () => ({
            libros: datosCrudos.libros
        })
    }
)