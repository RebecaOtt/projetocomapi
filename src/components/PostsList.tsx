import {useEffect, useState} from "react";
import { Post } from "./Post";
import { ListContainer } from "./style";

interface IPost{
    name: string;
    url: string;
}

export function PostsList(){
    const [posts, setPosts] = useState<IPost[]>([])

    async function getAllPosts(){
    await fetch("https://pokeapi.co/api/v2/pokemon")
    .then((response) => response.json())
    .then((json)=> setPosts(json.results));
    }

    useEffect(()=>{
        getAllPosts()
    },[] )

    return(
        <ListContainer>
        {posts.map(({name, url}) => (
            <li>
                <Post name={name} url={url}/>
            </li>
        ))}
        </ListContainer>
    )
}