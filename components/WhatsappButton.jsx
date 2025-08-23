import { FaWhatsapp } from "react-icons/fa";

const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/971509349048?text=مرحبًا، أود الاستفسار عن خدماتكم"
      target="_blank"
      rel="noopener noreferrer"
      style={{

        position: 'fixed',
        bottom: '10px',
        right: '20px',
        backgroundColor: 'rgb(45, 44, 111)',
        color: 'white',
        borderRadius: '50%',
        width: '50px',
        height: '50px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: '30px',
        boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
        zIndex: 1000,
      }}
    >
      <FaWhatsapp  />
    </a>
  );
};

export default WhatsAppButton;
