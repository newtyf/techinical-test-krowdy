import { RouterProvider } from "react-router";
import { ThemeProvider } from "@mui/material";
import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";
import { ApolloProvider } from "@apollo/client/react";

import { appRouter } from "./router/app.router";
import { defaultTheme } from "./themes/default";

const client = new ApolloClient({
  link: new HttpLink({ uri: "/graphql" }),
  cache: new InMemoryCache(),
});

export const QuotationSystem = () => {
  return (
    <ApolloProvider client={client}>
      <ThemeProvider theme={defaultTheme}>
        <RouterProvider router={appRouter} />
      </ThemeProvider>
    </ApolloProvider>
  );
};
