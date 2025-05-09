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
      <MdOutlineArrowDropDown className="text-[#464855] ml-0 " size={20} />
    </components.DropdownIndicator>
  );
};

const customStyles = {
  control: (base, state) => ({
    ...base,
    boxShadow: "none",
    minHeight: 36,
    width: "100%",
    flex: "wrap",
    minWidth: "70px",
    borderColor: state.isFocused ? "#cacfe7" : base.borderColor,
    "&:hover": {
      borderColor: "#cacfe7",
    },
    valueContainer: (base) => ({
      ...base,
      paddingLeft: 6, // controls spacing inside the input area
      paddingRight: 6,
      gap: 0,
    }),
  }),
  option: (base, state) => ({
    ...base,
    backgroundColor: state.isSelected ? "#6967CE" : "white",
    color: state.isSelected ? "white" : "#6B6F80",
    cursor: "pointer",
    fontSize: "12px",
    width: "100%",
    ":hover": {
      backgroundColor: !state.isSelected && "#E0E0E0",
      color: !state.isSelected && "#424242",
    },
  }),

  menu: (base) => ({
    ...base,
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
      <label
        className="block  text-[18px] text-[#2b335e] font-muli mb-1"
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
        maxMenuHeight={180}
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

export default CustomSelectTime;
