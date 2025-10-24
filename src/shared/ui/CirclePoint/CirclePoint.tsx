import React from "react";

type CirclePointProps = {
    index: number;
    position: { left: string; top: string };
    isActive: boolean;
    onSelect: () => void;
    label: string;
    rotationOffset: number;
}

export const CirclePoint: React.FC<CirclePointProps> = ({
                                                            index,
                                                            position,
                                                            isActive,
                                                            onSelect,
                                                            label,
                                                            rotationOffset
                                                        }) => (
    <div
        className="point_container"
        style={{
            ...position,
            transform: `translate(-50%, -50%) rotate(${-rotationOffset}deg)`
        }}
    >
        <div
            className={`point ${isActive ? 'active' : ''}`}
            onClick={onSelect}
        >
            <p>{index + 1}</p>
        </div>
        <div className={`label ${isActive ? 'active' : ''}`}>
            {label}
        </div>
    </div>
);
