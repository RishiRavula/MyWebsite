import axios from 'axios';
import config from '../../config.json';

export const getReadme = async () => {
  const { data } = await axios.get(config.readmeUrl);
  return data;
};

export const getWeather = async (city: string) => {
  try {
    const { data } = await axios.get(`https://wttr.in/${city}?ATm`);
    return data;
  } catch (error) {
    return 'Unable to fetch weather right now.';
  }
};

export const getQuote = async () => {
  try {
    const { data } = await axios.get('https://api.quotable.io/random');
    return {
      quote: `"${data.content}" - ${data.author}`,
    };
  } catch (error) {
    return {
      quote: 'Unable to fetch a quote at the moment. Please try again later.',
    };
  }
};
