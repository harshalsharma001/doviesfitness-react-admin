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
    borderColor: state.isFocused ? "#6967CE" : base.borderColor,
    borderWidth: "1.5px",
    "&:hover": {
      borderColor: "",
    },
    // maxHeight: "45px",
  }),
  option: (base, state) => ({
    ...base,
    backgroundColor: "#6B6F80",
    color: "#FFFFFF",
    cursor: "pointer",
    fontSize: "12px",
    ":hover": {
      backgroundColor: !state.isSelected && "#3D90D7",
      color: !state.isSelected && "#FFFFFF",
    },
  }),

  menu: (base) => ({
    ...base,
    maxHeight: "none",
    overflowY: "visible",
  }),
  menuList: (base) => ({
    ...base,
    maxHeight: "400px",
    overflowY: "auto",
    scrollbarWidth: "none",
    "&::-webkit-scrollbar": {
      display: "none",
    },
  }),

  noOptionsMessage: (base) => ({
    ...base,
    fontSize: "14px",
  }),
};

const CustomSelectTime = ({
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
  ...rest
}) => {
  return (
    <>
      <label className="block font-medium text-[18px] text-[#2b335e] font-muli mb-1">
        {label}
        {isAstrick && <span className="text-[#fa626b] ml-1.5">*</span>}
      </label>
      <Select
        options={options}
        value={value}
        onChange={onChange}
        isDisabled={isDisabled}
        placeholder={placeholder}
        hideSelectedOptions={hideSelectedOptions}
        noOptionsMessage={noOptionsMessage}
        styles={customStyles}
        menuPlacement={menuPlacement}
        menuPosition="absolute"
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

export default CustomSelectTime;
