import { useEffect, useState } from "react";
import { Card, Image } from "./style";


interface Props{
    name: string,
    url: string
}

export function Post({name,url}:Props){
    const [img, setImg] = useState("");

  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(response => {
        setImg(response.sprites.front_default);
      });
  }, [url]);
    
    return(
        <Card>
            <h1>{name}</h1>
            <Image src={img} alt={name} />
        </Card>
    )
}