
import winston from 'winston';
const {combine, timestamp} = winston.format;

const logFormat = winston.format.printf(({level, message, timestamp}) =>{
    return `[${timestamp}] [${level}] : ${message}`;
});
export const logger = winston.createLogger({
    
    format: combine(
        timestamp({format: 'YYYY-MM-DD HH:mm:ss'}),
        logFormat,
    ),
    transports:[
        new winston.transports.File({
            filename: 'logs/petstore-api.log',
            level: 'info',

        }),
        new winston.transports.Console({
            format: winston.format.simple(),
            level: 'info',
        })
    ]
});

