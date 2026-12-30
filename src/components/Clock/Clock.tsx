import { Clock as ClockIcon } from "lucide-react";
import { useState, useEffect } from "react";

import styles from "./Clock.module.css";

export function Clock() {
    const [time, setTime] = useState(new Date());

    useEffect(()=> {
        const intervalId = setInterval(() => {
            console.log("Tick");
            setTime(new Date());
        }, 1000);
        
        return ()=> clearInterval(intervalId);
    }, []);

    return (
        <p className={styles.time}>
            <ClockIcon size={16} aria-hidden="true" />
            {time.toLocaleTimeString()}
        </p>
    );
}
