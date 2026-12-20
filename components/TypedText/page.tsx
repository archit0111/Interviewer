"use client";

import { useEffect, useState } from "react";

export default function TypedText({text='', speed=26}:{text:string; speed?: number}){
    const [count,setCount]=useState(0);

    useEffect(()=>{
        if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){
            setCount(text.length);
            return;
        }
        setCount(0);

        const delay= Math.min(speed,2500/Math.max(text.length,1));
        const timer = setInterval(()=>{
            setCount((c)=>{
                if(c>=text.length) clearInterval(timer);
                return Math.min(c+1,text.length);
            });
        },delay);

        return ()=> clearInterval(timer);
    },[text,speed]);


    return(
        <>
        <span>
            {text.slice(0,count)}
            <span className="relative">
                {count<text.length&&<span className="absolute left-0 top-1 h-5 w-0.5 animate-pulse bg-current"></span>}
            </span>
            <span className="invisible">{text.slice(count)}</span>
        </span>
        </>
    )
}