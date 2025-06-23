import React from "react";
import Select, { components } from "react-select";
import { MdOutlineArrowDropDown } from "react-icons/md";
import makeAnimated from "react-select/animated";

const animatedComponents = makeAnimated();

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
  }),
  option: (base, state) => ({
    ...base,
    backgroundColor: state.isSelected ? "#6967CE" : "white",
    color: state.isSelected ? "white" : "#6B6F80",
    cursor: "pointer",
    fontSize: "14px",
    ":hover": {
      backgroundColor: !state.isSelected && "#E0E0E0",
      color: !state.isSelected && "#424242",
    },
  }),
  placeholder: (provided) => ({
    ...provided,
    color: "#9CA3AF",
    fontSize: "14px",
    // maxWidth: "150px",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  }),
  menu: (base) => ({
    ...base,
    zIndex: 99,
  }),
  multiValue: (base) => ({
    ...base,
    backgroundColor: "#000000",
    borderRadius: "4px",
    border: "1.5px solid #6967ce",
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
  isAstrick = false,
  menuPlacement = "auto",
  maxMenuHeight = 180,
  ...rest
}) => {
  return (
    <>
      <label
        className="block  text-[18px] text-[#2b335e] font-muli mb-2"
        style={{ fontWeight: 400 }}
      >
        {label}
        {isAstrick && <span className="text-[#fa626b] ml-1.5">*</span>}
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
        maxMenuHeight={maxMenuHeight}
        menuPlacement={menuPlacement}
        components={{
          ...animatedComponents,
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
