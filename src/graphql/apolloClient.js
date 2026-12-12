import {
  ApolloClient,
  HttpLink,
  InMemoryCache
} from '@apollo/client'

import { construirUrlApi } from '../utils/urlApi.js'

export const apolloClient = new ApolloClient({
  link: new HttpLink({
    uri: construirUrlApi('graphql')
  }),
  cache: new InMemoryCache()
})