export type MessageType = 'error' | 'info' | 'primary' | 'success' | 'warning';
export interface MessageProps {
    closable?: boolean;
    duration?: number;
    message: string;
    showIcon?: boolean;
    type?: MessageType;
}
