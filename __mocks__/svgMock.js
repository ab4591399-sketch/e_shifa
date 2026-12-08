const React = require('react');
const { View } = require('react-native');

// SVG files are transformed into components by Metro; in Jest render a plain View.
function SvgMock(props) {
  return React.createElement(View, props);
}

module.exports = SvgMock;
module.exports.default = SvgMock;
