/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, BoxProps } from '@mantine/core';
import React from 'react';
import './ImageWrapper.css';
import classes from './ImageWrapper.module.css';

interface ImageWrapperProps extends BoxProps {
  height?: string | number;
  width?: string | number;
  children?: React.ReactNode;
}

/**
 * Generic image wrapper component for sizing images relatively
 * based on container sizes. Provide either a height or width and
 * the image will size to that value and maintain its aspect ratio.
 */
export const ImageWrapper: React.FC<ImageWrapperProps> = ({
  height,
  width,
  className,
  style,
  children,
  ...rest
}) => {
  return (
    <Box
      {...rest}
      className={
        className ? `${classes.wrapper} ${className}` : classes.wrapper
      }
      style={{
        height: height || 'auto',
        width: width || 'auto',
        ...style,
      }}
    >
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          const imgClass = width ? 'relative-width' : 'relative-height';
          return React.cloneElement(child as React.ReactElement<any>, {
            className: `${(child.props as any).className ?? ''} ${imgClass}`.trim(),
          });
        }
      })}
    </Box>
  );
};
