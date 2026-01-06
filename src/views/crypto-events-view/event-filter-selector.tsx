import React from "react";
import {
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
} from "@/components/ui/select";

type Option = {
    label: string;
    value: string;
};

type Props = {
    value: string;
    onChange: (value: string) => void;
    options: Option[];
    placeholder?: string;
};

const EventFilterSelector = ({
    value,
    onChange,
    options,
    placeholder = "Select",
}: Props) => {
    return (
        <Select value={value} onValueChange={onChange}>
            <SelectTrigger className="border-[0.944px] border-[#00000033] rounded-[0.53125rem] shadow-none py-[0.35419rem] px-[0.70831rem] font-normal cursor-pointer text-[0.82638rem]">
                <SelectValue placeholder={placeholder} />
            </SelectTrigger>

            <SelectContent>
                {options.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
};

export default EventFilterSelector;
