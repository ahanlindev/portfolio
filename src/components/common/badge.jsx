import React from "react";
import "./styles/badge.css"
const Badge = ({children, className}) => {
    return (
        <div className={className + " badge"}>
            <div className="badge-content">
                {children}
            </div>
        </div>
    )
}

export default Badge;