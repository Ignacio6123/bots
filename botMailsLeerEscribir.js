const nodemailer = require('nodemailer');


//envia un mail
async function enviarCorreo(remitente, destinatario, asunto, cuerpo) {

    //Configurar el transportador
    let transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: remitente,
            pass: "una contraseña" //usar una contraseña de aplicacion de gmail
        }
    });

    // Define el contenido del correo
    let info = await transporter.sendMail({
        from: remitente,
        to: destinatario,
        subject: asunto,
        text: cuerpo
    });

    console.log('Correo enviado: %s', info.messageId);
}

                //cambiar

enviarCorreo('remitente', 'destinatario', 'Prueba bot', 'Hola, soy un bot')
    .catch(console.error);