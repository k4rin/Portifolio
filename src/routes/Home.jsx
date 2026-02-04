import React from "react";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext.jsx";

const Home = () => {
    
    const user ={
        image: "public/images/perfil.jpg",
        imageSize: 150,
        name: "Karine Santos",
        role: "Full-stack web Developer",
    }
    
  return (
    <div>
        <h1> Olá!</h1> 
        
         <img className="perfil" src={user.image} width={user.imageSize}/>
    <h1>Eu sou,{ user.name}</h1>
    <h2>{user.role}</h2>
    
    <p> Meu primeiro contato com a área de TI foi durante a minha graduação de Engenharia <br/>
        de Telecomunicações,com desenvolvimento web com WordPress na Softh Tech (empresa júnior do curso). <br/>
        Seguido do meu estágio em infraestrutura de TI na Veracel Celulose entre 2022 e 2023. <br/>
        Desde então busco me aprimorar na área de desenvolvimento, estudando por conta própria <br/> 
        e participando de bootcamps. Atualmente participo do Programa Desenvolve, bootcamp do <br/>
        Grupo Boticário em parceria com a Koru. Com o foco em Desenvolvimento de Software. <br/>
        Se quiser conhecer um pouco mais da minha trajetória, acesse meu LinkedIn.
    
    </p>
    <a href="https://www.linkedin.com/in/karine-cristine-lopes-dos-santos/" target="_blank" >LinkedIn</a>
    <a href="" target="_blank">Currículo</a>
    </div>
  );
}
export default Home;