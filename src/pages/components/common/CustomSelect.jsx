import React from "react";
import Select, { components } from "react-select";
import { MdOutlineArrowDropDown } from "react-icons/md";

const CustomMenuList = (props) => {
  // const selectedValue = props.selectProps.value;
  // console.log("Selected Value:", selectedValue);
  return (
    <components.MenuList {...props}>
      {/* <div className="px-3 py-2 text-sm text-gray-500  border-gray-200">
        Please select an option
      </div> */}
      {props.children}
    </components.MenuList>
  );
};

const DropdownIndicator = (props) => {
  return (
    <components.DropdownIndicator {...props}>
      <MdOutlineArrowDropDown className="text-[#464855]" size={25} />
    </components.DropdownIndicator>
  );
};

const customStyles = {
  control: (base, state) => ({
    ...base,
    boxShadow: "none",
    borderColor: state.isFocused ? "#cacfe7" : base.borderColor,
    "&:hover": {
      borderColor: "#cacfe7",
    },
    maxHeight: "45px",
  }),
  option: (base, state) => ({
    ...base,
    backgroundColor: state.isFocused ? "#E0E0E0" : "white",
    color: state.isFocused ? "#424242" : "#6B6F80",
    cursor: "pointer",
    fontSize: "14px",
  }),
  placeholder: (provided) => ({
    ...provided,
    color: "#9CA3AF",
    fontSize: "14px",
  }),
  menu: (base) => ({
    ...base,
  }),
  multiValue: (base) => ({
    ...base,
    backgroundColor: "#000000",
    borderRadius: "4px",
    padding: "2px",
  }),
  multiValueLabel: (base) => ({
    ...base,
    color: "#FFFFFF",
    fontWeight: "600",
  }),
  multiValueRemove: (base) => ({
    ...base,
    color: "#FFFFFF",
    cursor: "pointer",
    ":hover": {
      backgroundColor: "#000000",
    },
  }),
  noOptionsMessage: (base) => ({
    ...base,
    fontSize: "14px",
  }),
};

const CustomSelect = ({
  label = "",
  options = [],
  value,
  onChange,
  isMulti = false,
  placeholder = "Select",
  isDisabled = false,
  hideSelectedOptions = false,
  noOptionsMessage,
  ...rest
}) => {
  return (
    <>
      <label className="block font-medium text-[18px] text-[#2b335e] font-muli mb-1">
        {label}
      </label>
      <Select
        options={options}
        value={value}
        onChange={onChange}
        isMulti={isMulti}
        isDisabled={isDisabled}
        placeholder={placeholder}
        hideSelectedOptions={hideSelectedOptions}
        noOptionsMessage={noOptionsMessage}
        styles={customStyles}
        maxMenuHeight={180}
        components={{
          MenuList: CustomMenuList,
          DropdownIndicator,
          ClearIndicator: null,
          IndicatorSeparator: null,
        }}
        {...rest}
      />
    </>
  );
};

export default CustomSelect;
