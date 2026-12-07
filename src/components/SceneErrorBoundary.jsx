import { Component } from 'react';
import PropTypes from 'prop-types';

class SceneErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error('Unable to render the interactive 3D scene:', error);
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

SceneErrorBoundary.propTypes = {
  children: PropTypes.node,
  fallback: PropTypes.node.isRequired,
};

export default SceneErrorBoundary;
