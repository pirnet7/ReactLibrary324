import React from "react"

type MyButtonProps = {
  label: string
  onClick?: () => void
}

export const MyButton: React.FC<MyButtonProps> = ({ label, onClick }) => {
  return (
    <button
      style={{
        background: "#007bff",
        color: "white",
        padding: "10px 20px",
        borderRadius: "8px",
        border: "none",
        cursor: "pointer"
      }}
      onClick={onClick}
    >
      {label}
    </button>
  )
}
