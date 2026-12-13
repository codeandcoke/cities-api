import { findAllCities, cityExistsById, cityExistsByName, modifyCity, addCity, removeCity, findCity } from '../service/cities.js';

const getCities = (async (req, res) => {
    // TODO Añadir soporte para filtros
    const cities = await findAllCities();

    return res.status(200).json(cities);
});

const getCity = (async (req, res) => {
    const id = req.params.id;

    if (! await cityExistsById(id)) {
        return res.status(404).json({
            code: 404,
            title: 'not-found',
            message: 'the city does not exist'
        });
    }

    const city = await findCity(id);

    return res.status(200).json(city);
});

const postCity = (async (req, res) => {
    const name = req.body.name;
    if (name === '' || name === undefined) {
        return res.status(400).json({
            code: 400,
            title: 'bad-request',
            message: 'name is mandatory'
        });
    }

    if (await cityExistsByName(name)) {
        return res.status(409).json({
            code: 409,
            title: 'conflict',
            message: 'a city already exists with that name'
        });
    }
    
    // TODO Comprobar que altitude y population son de tipo entero
    const altitude = req.body.altitude;
    const population = req.body.population;
    const capital = req.body.capital;
    
    const newCity = await addCity(name, altitude, population, capital);

    res.status(201).json({
        id: newCity[0],
        name: name,
        altitude: altitude,
        population: population,
        capital: capital
    });
});

const putCity = (async (req, res) => {
    const id = req.params.id;
    
    if (!await cityExistsById(id)) {
        return res.status(404).json({
            code: 404,
            title: 'not-found',
            message: 'the city does not exist'
        });
    }

    const name = req.body.name;
    // TODO Validar alguna cosa
    const altitude = req.body.altitude;
    const population = req.body.population;
    const capital = req.body.capital;

    await modifyCity(id, name, altitude, population, capital);

    res.status(200).json({
        id: id,
        name: name,
        altitude: altitude,
        population: population,
        capital: capital
    });
});

const deleteCity = (async (req, res) => {
    const id = req.params.id;
    
    if (!await cityExistsById(id)) {
        return res.status(404).json({
            code: 404,
            title: 'not-found',
            message: 'the city does not exist'
        });
    }
    await removeCity(id);
    
    return res.status(204).end();
});

export {
    getCities,
    getCity,
    postCity,
    putCity,
    deleteCity
};