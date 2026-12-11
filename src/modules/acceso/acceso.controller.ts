import { Body, Controller, Post } from '@nestjs/common';
import { AccesoService } from './acceso.service';

@Controller('acceso')
export class AccesoController {

    constructor(public accesoservice: AccesoService){

    }

    @Post('logeo')
    logeo(@Body() datos:any){

        let reslogin=this.accesoservice.logearse(datos)
        return reslogin

    }

    @Post('registro')
    registrarse(@Body() datos:any){

        return this.accesoservice.registro(datos)

    }
}