import { PostsList } from "./PostsList";
import {  Header, Page } from "./style";

export function Main(){
    return(
        <Page>
            <Header>
                <h1>Pokemons</h1>
                <hr/>
            </Header>
        <PostsList/>
        </Page>
    )
}