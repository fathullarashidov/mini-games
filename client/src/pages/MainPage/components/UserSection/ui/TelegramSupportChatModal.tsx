import Modal from "react-modal";
import { ModalContainer } from "../UserSection.style";

const customStyles = {
  overlay: {
    zIndex: 200, 
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  content: {
    top: "50%",
    left: "50%",
    right: "auto",
    bottom: "auto",
    padding: 0,
    border: "none",
    background: "transparent",
    transform: "translate(-50%, -50%)",
    zIndex: 201, 
  },
};

interface ITelegramSupportChatModalProps {
  isOpen: boolean;
  onCloseModal?: () => void;
}

export const TelegramSupportChatModal = ({
  isOpen,
  onCloseModal,
}: ITelegramSupportChatModalProps) => {
  return (
    <Modal isOpen={isOpen} style={customStyles} onRequestClose={onCloseModal}>
      <ModalContainer>
        <h3>Напишите нам прямо сейчас!</h3>
        <p>
          Наша команда поддержки готова помочь. Просто перейдите в Telegram и
          напишите нам.
        </p>

        <a
          href="https://t.me/kristianarakelyan"
          target="_blank"
          rel="noopener noreferrer"
        >
          Открыть чат в Telegram
        </a>
      </ModalContainer>
    </Modal>
  );
};
