import { db } from "./data";

interface WeatherInterface {
  zip: string;
  weather: string;
  tempC: string;
  tempF: string;
  friends: string[];
}

export const resolvers = {
  Query: {
    weather: async (_parent: unknown, param: { zip?: string }) => {
      return [db.find(item => item.zip === param.zip)];
    }
  },
  Mutation: {
    weather: async (_parent: unknown, param: { data: WeatherInterface }) => {
      return [db.find(item => item.zip === param.data.zip)];
    }
  }
};