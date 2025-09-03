//const express = require('express');
//const bodyParser = require('body-parser');
const TelegramBot = require('node-telegram-bot-api');
const axios = require('axios');

// Reemplaza con tu token
const token = 'tu token';

// Crea una instancia del bot que utiliza el polling
const bot = new TelegramBot(token, { polling: true });

let totalPokemon = 0;

// Función para obtener el total de Pokémon
const obtenerTotalPokemon = async () => {
    try {
        const response = await axios.get('https://pokeapi.co/api/v2/pokemon?limit=1');
        totalPokemon = response.data.count; // Asigna el total a la variable
        //  console.log(`Total de Pokémon: ${totalPokemon}`);
    } catch (error) {
        console.error('Error al obtener el total de Pokémon:', error);
    }
};
// Llama a la función al iniciar el bot
obtenerTotalPokemon();


// Escucha mensajes
bot.on('message', async (msg) => {
    const chatId = msg.chat.id;
    const texto = msg.text.toLowerCase();

    if (texto.startsWith('/start')) {
        bot.sendMessage(chatId, 'Bienvenido! Te puedo proporcionar información sobre varios Pokémon. ' +
            'Escribe /pokemon seguido de un número entre 1 y ' + totalPokemon + ' para obtener información sobre ese Pokémon, ' +
            'o escribe /pokemonrandom para obtener la información de un Pokémon aleatorio.');
    } else if (texto.startsWith('/pokemon')) {
        // const pokemonName = texto.split(' ')[1]; // Ejemplo: /pokemon pikachu
        const pokemonId = texto.split(' ')[1]; // Ejemplo: /pokemon 25 para Pikachu

        if (pokemonId) {


            if (isNaN(pokemonId) || pokemonId < 1 || pokemonId > totalPokemon) {
                bot.sendMessage(chatId, `Por favor, proporciona un número válido entre 1 y ${totalPokemon}.`);
                return;
            }

            try {
                const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${pokemonId}`);
                const pokemon = response.data;

                // URL de la imagen del Pokémon
                const imageUrl = pokemon.sprites.front_default;

                const pokemonInfo = `
                    Nombre: ${pokemon.name}
                    ID: ${pokemon.id}
                    Altura: ${pokemon.height}
                    Peso: ${pokemon.weight}
                    Tipos: ${pokemon.types.map(type => type.type.name).join(', ')}
                `;

                // Enviar la imagen y la información
                await bot.sendPhoto(chatId, imageUrl);
                await bot.sendMessage(chatId, pokemonInfo);
                //bot.sendMessage(chatId, pokemonInfo);
            } catch (error) {
                bot.sendMessage(chatId, 'Pokémon no encontrado. Intenta otro número.');
            }
        } else if (texto.startsWith('/pokemonrandom')) {

            // Generar un número aleatorio entre 1 y el total de Pokémon
            const randomId = Math.floor(Math.random() * totalPokemon) + 1;

            try {
                const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${randomId}`);
                const pokemon = response.data;

                // URL de la imagen del Pokémon
                const imageUrl = pokemon.sprites.front_default;

                const pokemonInfo = `
                    Nombre: ${pokemon.name}
                    ID: ${pokemon.id}
                    Altura: ${pokemon.height}
                    Peso: ${pokemon.weight}
                    Tipos: ${pokemon.types.map(type => type.type.name).join(', ')}
                    `;

                // Enviar la imagen y la información
                await bot.sendPhoto(chatId, imageUrl);
                await bot.sendMessage(chatId, pokemonInfo);
            } catch (error) {
                bot.sendMessage(chatId, 'Error al obtener el Pokémon aleatorio. Inténtalo de nuevo.');
            }


        } else {
            bot.sendMessage(chatId, 'Por favor, proporciona un número. Ejemplo: /pokemon 25');
        }
    } else {
        bot.sendMessage(chatId, 'Usa el comando /pokemon seguido de un número o /pokemonrandom.');
    }
});